
# import frappe


# def execute(filters=None):
#     filters = frappe._dict(filters or {})

#     columns = [
#         {
#             "fieldname": "source",
#             "label": "Lead Source",
#             "fieldtype": "Data",
#             "width": 180
#         },
#         {
#             "fieldname": "enquiry_category",
#             "label": "Enquiry Category",
#             "fieldtype": "Data",
#             "width": 170
#         },
#         {
#             "fieldname": "total_leads",
#             "label": "Total Leads",
#             "fieldtype": "Int",
#             "width": 120
#         },
#         {
#             "fieldname": "open_leads",
#             "label": "Open Leads",
#             "fieldtype": "Int",
#             "width": 120
#         },
#         {
#             "fieldname": "converted_leads",
#             "label": "Converted Leads",
#             "fieldtype": "Int",
#             "width": 140
#         }
#     ]

#     conditions = ["1=1"]
#     values = {}

#     if filters.get("from_date"):
#         conditions.append("DATE(l.creation) >= %(from_date)s")
#         values["from_date"] = filters.from_date

#     if filters.get("to_date"):
#         conditions.append("DATE(l.creation) <= %(to_date)s")
#         values["to_date"] = filters.to_date

#     if filters.get("source"):
#         conditions.append("l.source = %(source)s")
#         values["source"] = filters.source

#     if filters.get("category"):
#         conditions.append(
#             "l.custom_enquiry_category = %(category)s"
#         )
#         values["category"] = filters.category

#     condition_string = " AND ".join(conditions)

#     data = frappe.db.sql(
#         f"""
#         SELECT
#             COALESCE(NULLIF(l.source, ''), 'Not Specified') AS source,

#             COALESCE(
#                 NULLIF(l.custom_enquiry_category, ''),
#                 'Not Specified'
#             ) AS enquiry_category,

#             COUNT(l.name) AS total_leads,

#             SUM(
#                 CASE
#                     WHEN l.status NOT IN (
#                         'Converted', 'Lost', 'Do Not Contact'
#                     )
#                     THEN 1 ELSE 0
#                 END
#             ) AS open_leads,

#             SUM(
#                 CASE
#                     WHEN l.status = 'Converted'
#                     THEN 1 ELSE 0
#                 END
#             ) AS converted_leads

#         FROM `tabLead` l

#         WHERE {condition_string}

#         GROUP BY
#             l.source,
#             l.custom_enquiry_category

#         ORDER BY
#             total_leads DESC
#         """,
#         values,
#         as_dict=True
#     )

#     return columns, data


import frappe
from frappe.utils import cint


def execute(filters=None):
    filters = frappe._dict(filters or {})

    data = get_data(filters)
    total_leads = sum(row["lead_count"] for row in data)

    for row in data:
        row["percentage"] = (
            round(row["lead_count"] * 100 / total_leads, 2)
            if total_leads
            else 0
        )

    columns = get_columns()

    report_summary = [
        {
            "label": "Total Leads",
            "value": total_leads,
            "indicator": "Blue",
            "datatype": "Int",
        }
    ]

    chart = {
        "data": {
            "labels": [row["lead_source"] for row in data],
            "datasets": [
                {
                    "name": "Lead Count",
                    "values": [row["lead_count"] for row in data],
                }
            ],
        },
        "type": "bar",
    }

    return columns, data, None, chart, report_summary


def get_columns():
    return [
        {
            "label": "Lead Source",
            "fieldname": "lead_source",
            "fieldtype": "Data",
            "width": 220,
        },
        {
            "label": "Lead Count",
            "fieldname": "lead_count",
            "fieldtype": "Int",
            "width": 140,
        },
        {
            "label": "Percentage",
            "fieldname": "percentage",
            "fieldtype": "Percent",
            "width": 140,
        },
    ]


def get_data(filters):
    conditions = ["1 = 1"]
    values = {}

    if filters.get("from_date"):
        conditions.append("lead.creation >= %(from_date)s")
        values["from_date"] = filters.from_date

    if filters.get("to_date"):
        conditions.append(
            "lead.creation < DATE_ADD(%(to_date)s, INTERVAL 1 DAY)"
        )
        values["to_date"] = filters.to_date

    if filters.get("enquiry_category"):
        conditions.append(
            "lead.custom_enquiry_category = %(enquiry_category)s"
        )
        values["enquiry_category"] = filters.enquiry_category

    where_clause = " AND ".join(conditions)

    return frappe.db.sql(
        f"""
        SELECT
            COALESCE(NULLIF(lead.source, ''), 'Not Specified')
                AS lead_source,
            COUNT(lead.name) AS lead_count

        FROM `tabLead` lead

        WHERE {where_clause}

        GROUP BY lead.source

        ORDER BY lead_count DESC
        """,
        values,
        as_dict=True,
    )
