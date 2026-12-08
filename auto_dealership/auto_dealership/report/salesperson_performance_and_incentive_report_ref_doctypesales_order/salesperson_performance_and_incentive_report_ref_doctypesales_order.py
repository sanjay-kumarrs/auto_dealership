
import frappe
from frappe import _
from frappe.utils import flt


def get_incentive_slabs():
    settings = frappe.get_doc(
        "Dealership Selling Settings", "Default"
    )

    slabs = []

    for row in settings.incentive_slabs:
        slabs.append({
            "minimum": flt(row.minimum_order_value),
            "maximum": flt(row.maximum_order_value),
            "points": flt(row.incentive_points)
        })

    if not slabs:
        frappe.throw(
            _("Please configure Incentive Slabs in Dealership Selling Settings.")
        )

    return sorted(slabs, key=lambda x: x["minimum"])


def calculate_incentive(amount, slabs):
    for slab in slabs:
        minimum = slab["minimum"]
        maximum = slab["maximum"]

        if amount >= minimum and (
            maximum == 0 or amount <= maximum
        ):
            return slab["points"]

    return 0


def execute(filters=None):
    filters = frappe._dict(filters or {})

    if not filters.get("from_date") or not filters.get("to_date"):
        frappe.throw(_("Please select both From Date and To Date."))

    if filters.from_date > filters.to_date:
        frappe.throw(_("From Date cannot be after To Date."))

    slabs = get_incentive_slabs()

    conditions = """
        so.docstatus = 1
        AND so.transaction_date BETWEEN %(from_date)s AND %(to_date)s
    """

    values = {
        "from_date": filters.from_date,
        "to_date": filters.to_date
    }

    if filters.get("sales_person"):
        conditions += " AND st.sales_person = %(sales_person)s"
        values["sales_person"] = filters.sales_person

    records = frappe.db.sql(
        f"""
        SELECT
            so.name AS sales_order,
            so.transaction_date,
            so.customer,
            st.sales_person,
            st.allocated_percentage,
            st.allocated_amount,
            CASE
                WHEN IFNULL(st.allocated_amount, 0) > 0
                THEN st.allocated_amount
                ELSE so.grand_total * st.allocated_percentage / 100
            END AS salesperson_sales_value

        FROM `tabSales Order` so

        INNER JOIN `tabSales Team` st
            ON st.parent = so.name
            AND st.parenttype = 'Sales Order'
            AND st.parentfield = 'sales_team'

        WHERE {conditions}

        ORDER BY st.sales_person, so.transaction_date
        """,
        values,
        as_dict=True
    )

    performance = {}

    for row in records:
        person = row.sales_person

        if person not in performance:
            performance[person] = {
                "sales_person": person,
                "sales_orders": set(),
                "total_sales_value": 0,
                "total_incentive_points": 0
            }

        amount = flt(row.salesperson_sales_value)

        performance[person]["sales_orders"].add(row.sales_order)
        performance[person]["total_sales_value"] += amount

        performance[person]["total_incentive_points"] += (
            calculate_incentive(amount, slabs)
        )

    data = []

    for person, result in performance.items():
        order_count = len(result["sales_orders"])
        total_sales = flt(result["total_sales_value"])

        data.append({
            "sales_person": person,
            "total_sales_orders": order_count,
            "total_sales_value": total_sales,
            "average_order_value": (
                total_sales / order_count if order_count else 0
            ),
            "incentive_points": result["total_incentive_points"]
        })

    columns = [
        {
            "label": _("Sales Person"),
            "fieldname": "sales_person",
            "fieldtype": "Link",
            "options": "Sales Person",
            "width": 180
        },
        {
            "label": _("Total Sales Orders"),
            "fieldname": "total_sales_orders",
            "fieldtype": "Int",
            "width": 140
        },
        {
            "label": _("Total Sales Value"),
            "fieldname": "total_sales_value",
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
            "label": _("Incentive Points"),
            "fieldname": "incentive_points",
            "fieldtype": "Float",
            "width": 130
        }
    ]

    return columns, data
