
import frappe
from frappe import _
from frappe.utils import getdate


def execute(filters=None):
    filters = frappe._dict(filters or {})

    columns = [
        {
            "label": _("Customer Group"),
            "fieldname": "customer_group",
            "fieldtype": "Link",
            "options": "Customer Group",
            "width": 180
        },
        {
            "label": _("Total Sales Orders"),
            "fieldname": "total_orders",
            "fieldtype": "Int",
            "width": 150
        },
        {
            "label": _("Total Sales Value"),
            "fieldname": "total_sales",
            "fieldtype": "Currency",
            "width": 160
        },
        {
            "label": _("Average Order Value"),
            "fieldname": "average_order_value",
            "fieldtype": "Currency",
            "width": 160
        },
        {
            "label": _("Total Customers"),
            "fieldname": "total_customers",
            "fieldtype": "Int",
            "width": 140
        }
    ]

    conditions = ["so.docstatus = 1"]
    values = {}

    if filters.get("from_date"):
        conditions.append(
            "so.transaction_date >= %(from_date)s"
        )
        values["from_date"] = getdate(filters.from_date)

    if filters.get("to_date"):
        conditions.append(
            "so.transaction_date <= %(to_date)s"
        )
        values["to_date"] = getdate(filters.to_date)

    if filters.get("customer_group"):
        conditions.append(
            "c.customer_group = %(customer_group)s"
        )
        values["customer_group"] = filters.customer_group

    if filters.get("customer"):
        conditions.append(
            "so.customer = %(customer)s"
        )
        values["customer"] = filters.customer

    data = frappe.db.sql(
        f"""
        SELECT
            c.customer_group,
            COUNT(DISTINCT so.name) AS total_orders,
            SUM(so.grand_total) AS total_sales,
            AVG(so.grand_total) AS average_order_value,
            COUNT(DISTINCT so.customer) AS total_customers

        FROM `tabSales Order` so

        INNER JOIN `tabCustomer` c
            ON c.name = so.customer

        WHERE {" AND ".join(conditions)}

        GROUP BY c.customer_group

        ORDER BY total_sales DESC
        """,
        values,
        as_dict=True
    )

    return columns, data
