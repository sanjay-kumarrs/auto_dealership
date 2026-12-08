
import frappe


def execute(filters=None):
    filters = frappe._dict(filters or {})

    columns = [
        {
            "fieldname": "opportunity",
            "label": "Opportunity ID",
            "fieldtype": "Link",
            "options": "Opportunity",
            "width": 160
        },
        {
            "fieldname": "party_name",
            "label": "Customer / Lead",
            "fieldtype": "Data",
            "width": 200
        },
        {
            "fieldname": "opportunity_type",
            "label": "Opportunity Type",
            "fieldtype": "Data",
            "width": 140
        },
        {
            "fieldname": "opportunity_amount",
            "label": "Opportunity Amount",
            "fieldtype": "Currency",
            "width": 150
        },
        {
            "fieldname": "sales_stage",
            "label": "Sales Stage",
            "fieldtype": "Data",
            "width": 150
        },
        {
            "fieldname": "opportunity_owner",
            "label": "Opportunity Owner",
            "fieldtype": "Data",
            "width": 180
        },
        {
            "fieldname": "source",
            "label": "Source",
            "fieldtype": "Data",
            "width": 130
        },
        {
            "fieldname": "expected_closing",
            "label": "Expected Closing Date",
            "fieldtype": "Date",
            "width": 160
        }
    ]

    conditions = ["o.status = 'Open'"]
    values = {}

    if filters.get("from_date"):
        conditions.append(
            "DATE(o.expected_closing) >= %(from_date)s"
        )
        values["from_date"] = filters.from_date

    if filters.get("to_date"):
        conditions.append(
            "DATE(o.expected_closing) <= %(to_date)s"
        )
        values["to_date"] = filters.to_date

    if filters.get("opportunity_owner"):
        conditions.append(
            "o.opportunity_owner = %(opportunity_owner)s"
        )
        values["opportunity_owner"] = filters.opportunity_owner

    if filters.get("sales_stage"):
        conditions.append("o.sales_stage = %(sales_stage)s")
        values["sales_stage"] = filters.sales_stage

    if filters.get("source"):
        conditions.append("o.source = %(source)s")
        values["source"] = filters.source

    condition_string = " AND ".join(conditions)

    data = frappe.db.sql(
        f"""
        SELECT
            o.name AS opportunity,
            o.party_name,
            o.opportunity_type,
            o.opportunity_amount,
            o.sales_stage,
            o.opportunity_owner,
            o.source,
            o.expected_closing

        FROM `tabOpportunity` o

        WHERE {condition_string}

        ORDER BY o.expected_closing ASC
        """,
        values,
        as_dict=True
    )

    for row in data:
        if row.opportunity_owner:
            row.opportunity_owner = frappe.db.get_value(
                "User", row.opportunity_owner, "full_name"
            ) or row.opportunity_owner

    return columns, data
