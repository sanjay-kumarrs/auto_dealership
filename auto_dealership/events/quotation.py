import frappe


def validate_quotation_approval(doc, method=None):
    user = frappe.session.user
    roles = frappe.get_roles(user)

    is_admin = user == "Administrator"
    is_sales_manager = "Sales Manager" in roles
    is_management = "Dealership Management" in roles

    old_doc = doc.get_doc_before_save()
    old_state = old_doc.workflow_state if old_doc else ""

    new_state = doc.workflow_state
    amount = doc.grand_total or 0

    # --------------------------------------------------
    # MANAGEMENT ESCALATION
    # --------------------------------------------------

    if new_state == "Pending Management":
        if amount <= 1500000:
            frappe.throw(
                "Only quotations above ₹15,00,000 require Management approval."
            )

        if old_state != "Pending Sales Manager":
            frappe.throw(
                "Quotation must first be reviewed by the Sales Manager."
            )

        if not (is_sales_manager or is_admin):
            frappe.throw(
                "Only the Sales Manager can forward a quotation to Management."
            )

    # --------------------------------------------------
    # APPROVAL ENFORCEMENT
    # --------------------------------------------------

    if new_state == "Approved" and doc.docstatus == 1:

        # Up to ₹5 lakh: direct submission allowed
        if amount <= 500000:
            return

        # ₹5 lakh to ₹15 lakh: Sales Manager approval
        if amount <= 1500000:
            if old_state != "Pending Sales Manager":
                frappe.throw(
                    "This quotation requires Sales Manager approval before submission."
                )

            if not (is_sales_manager or is_admin):
                frappe.throw(
                    "Only the Sales Manager can approve this quotation."
                )

        # Above ₹15 lakh: Management approval
        else:
            if old_state != "Pending Management":
                frappe.throw(
                    "This quotation requires Sales Manager and Management approval."
                )

            if not (is_management or is_admin):
                frappe.throw(
                    "Only Dealership Management can approve this quotation."
                )

    # --------------------------------------------------
    # REJECTION ENFORCEMENT
    # --------------------------------------------------

    if new_state == "Rejected":
        if old_state == "Pending Sales Manager":
            if not (is_sales_manager or is_admin):
                frappe.throw(
                    "Only the Sales Manager can reject this quotation."
                )

        elif old_state == "Pending Management":
            if not (is_management or is_admin):
                frappe.throw(
                    "Only Dealership Management can reject this quotation."
                )