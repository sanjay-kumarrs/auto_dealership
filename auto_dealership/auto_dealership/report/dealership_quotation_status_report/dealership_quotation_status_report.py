
import frappe
from frappe import _
from frappe.utils import flt, getdate


def execute(filters=None):
    filters = frappe._dict(filters or {})

    columns = [
        {
            "label": _("Quotation"),
            "fieldname": "quotation",
            "fieldtype": "Link",
            "options": "Quotation",
            "width": 160
        },
        {
            "label": _("Customer"),
            "fieldname": "customer",
            "fieldtype": "Link",
            "options": "Customer",
            "width": 180
        },
        {
            "label": _("Transaction Date"),
            "fieldname": "transaction_date",
            "fieldtype": "Date",
            "width": 120
        },
        # {
        #     "label": _("Salesperson"),
        #     "fieldname": "sales_person",
        #     "fieldtype": "Link",
        #     "options": "Sales Person",
        #     "width": 150
        # },
        {
            "label": _("Grand Total"),
            "fieldname": "grand_total",
            "fieldtype": "Currency",
            "width": 130
        },
        {
            "label": _("Workflow State"),
            "fieldname": "workflow_state",
            "fieldtype": "Data",
            "width": 160
        },
        # {
        #     "label": _("Document Status"),
        #     "fieldname": "status",
        #     "fieldtype": "Data",
        #     "width": 130
        # },
        {
            "label": _("Valid Till"),
            "fieldname": "valid_till",
            "fieldtype": "Date",
            "width": 120
        }
    ]

    conditions = ["1=1"]
    values = {}

    if filters.get("from_date"):
        conditions.append("q.transaction_date >= %(from_date)s")
        values["from_date"] = getdate(filters.from_date)

    if filters.get("to_date"):
        conditions.append("q.transaction_date <= %(to_date)s")
        values["to_date"] = getdate(filters.to_date)

    if filters.get("customer"):
        conditions.append("q.party_name = %(customer)s")
        values["customer"] = filters.customer

    if filters.get("workflow_state"):
        conditions.append("q.workflow_state = %(workflow_state)s")
        values["workflow_state"] = filters.workflow_state

    if filters.get("status"):
        conditions.append("q.status = %(status)s")
        values["status"] = filters.status

    if filters.get("sales_person"):
        conditions.append("""
            EXISTS (
                SELECT 1
                FROM `tabSales Team` st
                WHERE st.parent = q.name
                AND st.parenttype = 'Quotation'
                AND st.parentfield = 'sales_team'
                AND st.sales_person = %(sales_person)s
            )
        """)
        values["sales_person"] = filters.sales_person

    data = frappe.db.sql(
        f"""
        SELECT
            q.name AS quotation,
            q.party_name AS customer,
            q.transaction_date,
            q.grand_total,
            q.workflow_state,
            q.status,
            q.valid_till,
            (
                SELECT GROUP_CONCAT(st.sales_person SEPARATOR ', ')
                FROM `tabSales Team` st
                WHERE st.parent = q.name
                AND st.parenttype = 'Quotation'
                AND st.parentfield = 'sales_team'
            ) AS sales_person

        FROM `tabQuotation` q

        WHERE {" AND ".join(conditions)}

        ORDER BY q.transaction_date DESC, q.name DESC
        """,
        values,
        as_dict=True
    )

    return columns, data
