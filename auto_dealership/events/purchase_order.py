
import frappe
from frappe import _
from frappe.utils import flt


def get_buying_settings():
    settings = frappe.get_doc("Dealership Buying Settings", "Default")

    if not settings:
        frappe.throw(_("Dealership Buying Settings 'Default' not found."))

    return settings


def validate_purchase_order_approval(doc, method=None):
    settings = get_buying_settings()

    approval_limit = flt(
        settings.purchase_manager_approval_limit
    )

    purchase_manager_role = settings.purchase_manager_role
    management_role = settings.management_role

    pending_purchase_manager_state = (
        (settings.pending_purchase_manager_state or "").strip()
    )

    pending_management_state = (
        (settings.pending_management_state or "").strip()
    )

    approved_state = (settings.approved_state or "").strip()
    rejected_state = (settings.rejected_state or "").strip()

    user = frappe.session.user
    roles = frappe.get_roles(user)

    # System Manager can bypass approval checks
    if "System Manager" in roles:
        return

    total = flt(doc.grand_total)

    # Validate Purchase Manager approval routing
    if doc.workflow_state == pending_purchase_manager_state:

        if total > approval_limit:
            frappe.throw(
                _(
                    "Purchase Order value exceeds the Purchase Manager "
                    "approval limit. Management approval is required."
                )
            )

    # Validate Management approval routing
    elif doc.workflow_state == pending_management_state:

        if total <= approval_limit:
            frappe.throw(
                _(
                    "Purchase Order value is within the Purchase Manager "
                    "approval limit. Please use the Purchase Manager "
                    "approval workflow."
                )
            )

    # Validate final approval
    elif doc.workflow_state == approved_state:

        if total <= approval_limit:

            if purchase_manager_role not in roles:
                frappe.throw(
                    _("Only Purchase Manager can approve this Purchase Order.")
                )

        else:

            if management_role not in roles:
                frappe.throw(
                    _("Management approval is required for this Purchase Order.")
                )

    # Prevent direct submission without workflow approval
    if doc.docstatus == 1:

        if doc.workflow_state != approved_state:
            frappe.throw(
                _("Purchase Order cannot be submitted without approval.")
            )

    # Reject state should not be submitted
    if doc.workflow_state == rejected_state and doc.docstatus == 1:
        frappe.throw(
            _("Rejected Purchase Order cannot be submitted.")
        )
