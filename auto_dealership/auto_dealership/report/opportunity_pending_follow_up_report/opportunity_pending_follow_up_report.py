
import frappe


def execute(filters=None):
    filters = frappe._dict(filters or {})

    columns = get_columns()
    data = get_data(filters)

    return columns, data


def get_columns():
    return [
        {
            "label": "Opportunity",
            "fieldname": "opportunity",
            "fieldtype": "Link",
            "options": "Opportunity",
            "width": 170,
        },
        {
            "label": "Customer / Lead",
            "fieldname": "party_name",
            "fieldtype": "Data",
            "width": 180,
        },
        {
            "label": "Opportunity From",
            "fieldname": "opportunity_from",
            "fieldtype": "Data",
            "width": 130,
        },
        {
            "label": "Opportunity Owner",
            "fieldname": "owner",
            "fieldtype": "Link",
            "options": "User",
            "width": 180,
        },
        {
            "label": "Next Follow-Up Date",
            "fieldname": "next_followup_date",
            "fieldtype": "Date",
            "width": 150,
        },
        {
            "label": "Opportunity Status",
            "fieldname": "status",
            "fieldtype": "Data",
            "width": 130,
        },
        {
            "label": "Follow-Up Status",
            "fieldname": "followup_status",
            "fieldtype": "Data",
            "width": 130,
        },
    ]


def get_data(filters):
    conditions = [
        "IFNULL(opportunity.status, '') NOT IN ('Converted', 'Lost')",
        "opportunity.custom_next_followup_date < CURDATE()",
        "opportunity.custom_next_followup_date IS NOT NULL",
    ]

    values = {}

    if filters.get("from_date"):
        conditions.append(
            "opportunity.custom_next_followup_date >= %(from_date)s"
        )
        values["from_date"] = filters.from_date

    if filters.get("to_date"):
        conditions.append(
            "opportunity.custom_next_followup_date <= %(to_date)s"
        )
        values["to_date"] = filters.to_date

    if filters.get("owner"):
        conditions.append("opportunity.owner = %(owner)s")
        values["owner"] = filters.owner

    where_clause = " AND ".join(conditions)

    return frappe.db.sql(
        f"""
        SELECT
            opportunity.name AS opportunity,
            opportunity.party_name AS party_name,
            opportunity.opportunity_from AS opportunity_from,
            opportunity.owner AS owner,
            opportunity.custom_next_followup_date AS next_followup_date,
            opportunity.status AS status,
            'Overdue' AS followup_status

        FROM `tabOpportunity` opportunity

        WHERE {where_clause}

        ORDER BY
            opportunity.custom_next_followup_date ASC,
            opportunity.creation DESC
        """,
        values,
        as_dict=True,
    )
