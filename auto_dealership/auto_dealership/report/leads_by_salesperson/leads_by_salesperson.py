
import frappe


def execute(filters=None):
    filters = frappe._dict(filters or {})

    columns = [
        {
            "fieldname": "salesperson",
            "label": "Salesperson",
            "fieldtype": "Data",
            "width": 200
        },
        {
            "fieldname": "total_leads",
            "label": "Total Leads",
            "fieldtype": "Int",
            "width": 120
        },
        {
            "fieldname": "open_leads",
            "label": "Open Leads",
            "fieldtype": "Int",
            "width": 120
        },
        {
            "fieldname": "converted_leads",
            "label": "Converted Leads",
            "fieldtype": "Int",
            "width": 140
        },
        {
            "fieldname": "last_lead_created",
            "label": "Last Lead Created",
            "fieldtype": "Date",
            "width": 150
        }
    ]

    conditions = [
        "t.reference_type = 'Lead'",
        "t.allocated_to IS NOT NULL",
        "t.status != 'Cancelled'"
    ]
    values = {}

    if filters.get("from_date"):
        conditions.append("DATE(l.creation) >= %(from_date)s")
        values["from_date"] = filters.from_date

    if filters.get("to_date"):
        conditions.append("DATE(l.creation) <= %(to_date)s")
        values["to_date"] = filters.to_date

    if filters.get("sales_user"):
        conditions.append("t.allocated_to = %(sales_user)s")
        values["sales_user"] = filters.sales_user

    if filters.get("source"):
        conditions.append("l.source = %(source)s")
        values["source"] = filters.source

    condition_string = " AND ".join(conditions)

    data = frappe.db.sql(
        f"""
        SELECT
            t.allocated_to AS salesperson,
            COUNT(DISTINCT l.name) AS total_leads,

            COUNT(DISTINCT CASE
                WHEN l.status NOT IN (
                    'Converted', 'Lost', 'Do Not Contact'
                )
                THEN l.name
            END) AS open_leads,

            COUNT(DISTINCT CASE
                WHEN l.status = 'Converted'
                THEN l.name
            END) AS converted_leads,

            MAX(DATE(l.creation)) AS last_lead_created

        FROM `tabToDo` t

        INNER JOIN `tabLead` l
            ON l.name = t.reference_name

        WHERE {condition_string}

        GROUP BY t.allocated_to

        ORDER BY total_leads DESC
        """,
        values,
        as_dict=True
    )

    for row in data:
        row.salesperson = frappe.db.get_value(
            "User", row.salesperson, "full_name"
        ) or row.salesperson

    return columns, data
