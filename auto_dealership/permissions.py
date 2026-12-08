
import frappe


def is_sales_manager(user):
    roles = frappe.get_roles(user)

    return (
        user == "Administrator"
        or "Sales Manager" in roles
        or "Dealership Management" in roles
    )


def lead_query(user):
    if not user:
        user = frappe.session.user

    if is_sales_manager(user):
        return ""

    if "Sales User" not in frappe.get_roles(user):
        return ""

    escaped_user = frappe.db.escape(user)

    return f"""
        (
            `tabLead`.owner = {escaped_user}
            OR `tabLead`.name IN (
                SELECT reference_name
                FROM `tabToDo`
                WHERE reference_type = 'Lead'
                AND allocated_to = {escaped_user}
                AND status = 'Open'
            )
        )
    """


def lead_has_permission(doc, user=None, permission_type=None):
    if not user:
        user = frappe.session.user

    if is_sales_manager(user):
        return True

    if "Sales User" not in frappe.get_roles(user):
        return None

    if doc.owner == user:
        return True

    assigned = frappe.db.exists(
        "ToDo",
        {
            "reference_type": "Lead",
            "reference_name": doc.name,
            "allocated_to": user,
            "status": "Open",
        },
    )

    return bool(assigned)

def opportunity_query(user):
    if not user:
        user = frappe.session.user

    if is_sales_manager(user):
        return ""

    if "Sales User" not in frappe.get_roles(user):
        return ""

    escaped_user = frappe.db.escape(user)

    return f"""
        (
            `tabOpportunity`.owner = {escaped_user}
            OR `tabOpportunity`.name IN (
                SELECT reference_name
                FROM `tabToDo`
                WHERE reference_type = 'Opportunity'
                AND allocated_to = {escaped_user}
                AND status = 'Open'
            )
        )
    """


def opportunity_has_permission(doc, user=None, permission_type=None):
    if not user:
        user = frappe.session.user

    if is_sales_manager(user):
        return True

    if "Sales User" not in frappe.get_roles(user):
        return None

    if doc.owner == user:
        return True

    assigned = frappe.db.exists(
        "ToDo",
        {
            "reference_type": "Opportunity",
            "reference_name": doc.name,
            "allocated_to": user,
            "status": "Open",
        },
    )

    return bool(assigned)

def todo_query(user):
    if not user:
        user = frappe.session.user

    if is_sales_manager(user):
        return ""

    if "Sales User" not in frappe.get_roles(user):
        return ""

    escaped_user = frappe.db.escape(user)

    return f"""
        (
            `tabToDo`.owner = {escaped_user}
            OR `tabToDo`.allocated_to = {escaped_user}
            OR `tabToDo`.assigned_by = {escaped_user}
        )
    """


def todo_has_permission(doc, user=None, permission_type=None):
    if not user:
        user = frappe.session.user

    if is_sales_manager(user):
        return True

    if "Sales User" not in frappe.get_roles(user):
        return None

    return (
        doc.owner == user
        or doc.allocated_to == user
        or doc.assigned_by == user
    )

def event_query(user):
    if not user:
        user = frappe.session.user

    if is_sales_manager(user):
        return ""

    if "Sales User" not in frappe.get_roles(user):
        return ""

    escaped_user = frappe.db.escape(user)

    return f"""
        (
            `tabEvent`.owner = {escaped_user}
            OR EXISTS (
                SELECT 1
                FROM `tabEvent Participants` ep
                WHERE ep.parent = `tabEvent`.name
                AND (
                    (
                        ep.reference_doctype = 'Lead'
                        AND ep.reference_docname IN (
                            SELECT name
                            FROM `tabLead`
                            WHERE owner = {escaped_user}
                        )
                    )
                    OR
                    (
                        ep.reference_doctype = 'Opportunity'
                        AND ep.reference_docname IN (
                            SELECT name
                            FROM `tabOpportunity`
                            WHERE owner = {escaped_user}
                        )
                    )
                )
            )
        )
    """


def event_has_permission(doc, user=None, permission_type=None):
    if not user:
        user = frappe.session.user

    if is_sales_manager(user):
        return True

    if "Sales User" not in frappe.get_roles(user):
        return None

    if doc.owner == user:
        return True

    for participant in doc.get("event_participants", []):
        if participant.reference_doctype in ["Lead", "Opportunity"]:
            reference_doc = frappe.get_doc(
                participant.reference_doctype,
                participant.reference_docname,
            )

            if frappe.has_permission(
                doc=reference_doc,
                user=user,
                ptype="read",
            ):
                return True

    return False