
import frappe
from frappe import _
from frappe.utils import flt, getdate


def get_incentive_slabs():
    settings_name = frappe.db.get_value(
        "Dealership Selling Settings",
        {"settings_name": "Default"},
        "name"
    )

    if not settings_name:
        frappe.throw(
            _("Dealership Selling Settings record 'Default' was not found.")
        )

    slabs = frappe.get_all(
        "Dealership Incentive Slab",
        filters={"parent": settings_name, "parenttype": "Dealership Selling Settings"},
        fields=[
            "minimum_order_value",
            "maximum_order_value",
            "incentive_points"
        ],
        order_by="minimum_order_value asc"
    )

    if not slabs:
        frappe.throw(
            _("Please configure Incentive Slabs in Dealership Selling Settings.")
        )

    return slabs


def calculate_incentive(amount, slabs):
    for slab in slabs:
        minimum = flt(slab.minimum_order_value)
        maximum = flt(slab.maximum_order_value)

        if amount >= minimum and (
            maximum == 0 or amount <= maximum
        ):
            return flt(slab.incentive_points)

    return 0


def execute(filters=None):
    filters = frappe._dict(filters or {})

    if not filters.get("from_date") or not filters.get("to_date"):
        frappe.throw(_("Please select From Date and To Date."))

    from_date = getdate(filters.from_date)
    to_date = getdate(filters.to_date)

    if from_date > to_date:
        frappe.throw(_("From Date cannot be later than To Date."))

    slabs = get_incentive_slabs()

    conditions = [
        "so.docstatus = 1",
        "so.transaction_date BETWEEN %(from_date)s AND %(to_date)s",
        "IFNULL(st.sales_person, '') != ''"
    ]

    values = {
        "from_date": from_date,
        "to_date": to_date
    }

    if filters.get("sales_person"):
        conditions.append("st.sales_person = %(sales_person)s")
        values["sales_person"] = filters.sales_person

    where_clause = " AND ".join(conditions)

    records = frappe.db.sql(
        f"""
        SELECT
            so.name AS sales_order,
            st.sales_person,
            CASE
                WHEN IFNULL(st.allocated_amount, 0) > 0
                    THEN st.allocated_amount
                ELSE
                    so.grand_total * IFNULL(st.allocated_percentage, 0) / 100
            END AS allocated_sales_value

        FROM `tabSales Order` so

        INNER JOIN `tabSales Team` st
            ON st.parent = so.name
            AND st.parenttype = 'Sales Order'
            AND st.parentfield = 'sales_team'

        WHERE {where_clause}

        ORDER BY st.sales_person, so.transaction_date
        """,
        values,
        as_dict=True
    )

    performance = {}

    for row in records:
        salesperson = row.sales_person
        order_value = flt(row.allocated_sales_value)

        if salesperson not in performance:
            performance[salesperson] = {
                "orders": set(),
                "total_sales": 0,
                "incentive_points": 0
            }

        performance[salesperson]["orders"].add(row.sales_order)
        performance[salesperson]["total_sales"] += order_value
        performance[salesperson]["incentive_points"] += (
            calculate_incentive(order_value, slabs)
        )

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

    data = []

    for salesperson, result in performance.items():
        order_count = len(result["orders"])
        total_sales = flt(result["total_sales"])

        data.append({
            "sales_person": salesperson,
            "total_sales_orders": order_count,
            "total_sales_value": total_sales,
            "average_order_value": (
                total_sales / order_count if order_count else 0
            ),
            "incentive_points": result["incentive_points"]
        })

    return columns, data
