
import frappe
from frappe.utils import getdate


def execute(filters=None):
    filters = frappe._dict(filters or {})

    lead_meta = frappe.get_meta("Lead")
    customer_meta = frappe.get_meta("Customer")

    conditions = ["l.status = 'Converted'"]
    values = {}

    if filters.get("from_date"):
        conditions.append("l.creation >= %(from_date)s")
        values["from_date"] = filters.from_date

    if filters.get("to_date"):
        conditions.append("l.creation < DATE_ADD(%(to_date)s, INTERVAL 1 DAY)")
        values["to_date"] = filters.to_date

    if filters.get("source"):
        conditions.append("l.source = %(source)s")
        values["source"] = filters.source

    if filters.get("category") and lead_meta.has_field(
        "custom_enquiry_category"
    ):
        conditions.append(
            "l.custom_enquiry_category = %(category)s"
        )
        values["category"] = filters.category

    if filters.get("sales_user"):
        conditions.append("l.lead_owner = %(sales_user)s")
        values["sales_user"] = filters.sales_user

    customer_join = ""
    customer_select = "NULL AS customer_name"

    if customer_meta.has_field("lead_name"):
        customer_join = """
            LEFT JOIN `tabCustomer` c
                ON c.lead_name = l.name
        """
        customer_select = "c.customer_name AS customer_name"

    where_clause = " AND ".join(conditions)

    data = frappe.db.sql(
        f"""
        SELECT
            l.name AS lead_id,
            l.lead_name,
            l.source,
            l.custom_enquiry_category,
            l.lead_owner,
            l.email_id,
            l.mobile_no,
            {customer_select},
            l.creation AS converted_lead_created
        FROM `tabLead` l
        {customer_join}
        WHERE {where_clause}
        ORDER BY l.creation DESC
        """,
        values,
        as_dict=True
    )

    columns = [
        {
            "fieldname": "lead_id",
            "label": "Lead ID",
            "fieldtype": "Link",
            "options": "Lead",
            "width": 150
        },
        {
            "fieldname": "lead_name",
            "label": "Lead Name",
            "fieldtype": "Data",
            "width": 170
        },
        {
            "fieldname": "customer_name",
            "label": "Customer Name",
            "fieldtype": "Data",
            "width": 180
        },
        {
            "fieldname": "source",
            "label": "Lead Source",
            "fieldtype": "Data",
            "width": 130
        },
        {
            "fieldname": "custom_enquiry_category",
            "label": "Enquiry Category",
            "fieldtype": "Data",
            "width": 150
        },
        {
            "fieldname": "lead_owner",
            "label": "Sales User",
            "fieldtype": "Link",
            "options": "User",
            "width": 180
        },
        {
            "fieldname": "email_id",
            "label": "Email",
            "fieldtype": "Data",
            "width": 190
        },
        {
            "fieldname": "mobile_no",
            "label": "Mobile",
            "fieldtype": "Data",
            "width": 130
        },
        {
            "fieldname": "converted_lead_created",
            "label": "Lead Created On",
            "fieldtype": "Datetime",
            "width": 170
        }
    ]

    return columns, data
