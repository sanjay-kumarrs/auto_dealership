
import frappe


def execute(filters=None):
    filters = frappe._dict(filters or {})

    columns = [
        {
            "fieldname": "task_id",
            "label": "Task ID",
            "fieldtype": "Link",
            "options": "ToDo",
            "width": 150
        },
        {
            "fieldname": "subject",
            "label": "Subject",
            "fieldtype": "Data",
            "width": 220
        },
        {
            "fieldname": "lead",
            "label": "Lead",
            "fieldtype": "Link",
            "options": "Lead",
            "width": 160
        },
        {
            "fieldname": "assigned_to",
            "label": "Assigned To",
            "fieldtype": "Data",
            "width": 180
        },
        {
            "fieldname": "due_date",
            "label": "Due Date",
            "fieldtype": "Date",
            "width": 120
        },
        {
            "fieldname": "status",
            "label": "Status",
            "fieldtype": "Data",
            "width": 110
        },
        {
            "fieldname": "priority",
            "label": "Priority",
            "fieldtype": "Data",
            "width": 100
        }
    ]

    conditions = [
        "t.reference_type = 'Lead'",
        "t.status = 'Open'"
    ]
    values = {}

    if filters.get("from_date"):
        conditions.append("t.date >= %(from_date)s")
        values["from_date"] = filters.from_date

    if filters.get("to_date"):
        conditions.append("t.date <= %(to_date)s")
        values["to_date"] = filters.to_date

    if filters.get("assigned_to"):
        conditions.append("t.allocated_to = %(assigned_to)s")
        values["assigned_to"] = filters.assigned_to

    follow_up_status = filters.get("follow_up_status")

    if follow_up_status == "Overdue":
        conditions.append("t.date < CURDATE()")

    elif follow_up_status == "Today":
        conditions.append("t.date = CURDATE()")

    elif follow_up_status == "Upcoming":
        conditions.append("t.date > CURDATE()")

    condition_string = " AND ".join(conditions)

    data = frappe.db.sql(
        f"""
        SELECT
            t.name AS task_id,
            t.description AS subject,
            t.reference_name AS lead,
            t.allocated_to AS assigned_to,
            t.date AS due_date,
            t.status,
            t.priority

        FROM `tabToDo` t

        WHERE {condition_string}

        ORDER BY t.date ASC, t.priority DESC
        """,
        values,
        as_dict=True
    )

    for row in data:
        if row.assigned_to:
            row.assigned_to = frappe.db.get_value(
                "User", row.assigned_to, "full_name"
            ) or row.assigned_to

    return columns, data
