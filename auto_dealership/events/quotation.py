
import frappe
from frappe.utils import flt


def get_dealership_settings():
    """Fetch the dealership selling configuration."""

    settings_name = "Default"

    if not frappe.db.exists(
        "Dealership Selling Settings", settings_name
    ):
        frappe.throw(
            "Dealership Selling Settings record 'Default' does not exist."
        )

    return frappe.get_doc(
        "Dealership Selling Settings", settings_name
    )


def validate_quotation_approval(doc, method=None):
    """Enforce quotation approval rules using configured settings."""

    settings = get_dealership_settings()

    user = frappe.session.user
    roles = frappe.get_roles(user)

    # Configured roles
    sales_manager_role = settings.sales_manager_role
    management_role = settings.management_role
    system_management_role = settings.system_management_role

    is_admin = user == "Administrator"

    is_sales_manager = (
        sales_manager_role in roles if sales_manager_role else False
    )

    is_management = (
        management_role in roles if management_role else False
    )

    is_system_manager = (
        system_management_role in roles
        if system_management_role else False
    )

    has_approval_override = is_admin or is_system_manager

    # Configured approval limits
    direct_limit = flt(settings.direct_approval_limit)
    manager_limit = flt(settings.sales_manager_approval_limit)

    if manager_limit < direct_limit:
        frappe.throw(
            "Sales Manager approval limit cannot be lower than "
            "the direct approval limit."
        )

    # Configured workflow states
    pending_sales_manager = (settings.pending_sales_manager_state or "").strip()
    pending_management = (settings.pending_management_state or "").strip()
    approved_state = (settings.approved_state or "").strip()
    rejected_state = (settings.rejected_state or "").strip()

    # Previous and current workflow states
    old_doc = doc.get_doc_before_save()
    old_state = ((old_doc.workflow_state if old_doc else "") or "").strip()

    new_state = (doc.workflow_state or "").strip()
    amount = flt(doc.grand_total)

    # Always validate discounts
    validate_quotation_discount(doc, settings, roles)

    # --------------------------------------------------
    # MANAGEMENT ESCALATION
    # --------------------------------------------------

    if new_state == pending_management:

        if amount <= manager_limit:
            frappe.throw(
                "This quotation does not require Management approval "
                "under the configured approval limits."
            )

        if old_state != pending_sales_manager:
            frappe.throw(
                "Quotation must first be reviewed by the Sales Manager."
            )

        if not (is_sales_manager or has_approval_override):
            frappe.throw(
                "Only the configured Sales Manager role can "
                "forward a quotation to Management."
            )

    # --------------------------------------------------
    # APPROVAL ENFORCEMENT
    # --------------------------------------------------

    if new_state == approved_state and doc.docstatus == 1:

        # Direct approval
        if amount <= direct_limit:
            return

        # Sales Manager approval
        if amount <= manager_limit:

            if old_state != pending_sales_manager:
                frappe.throw(
                    "This quotation requires Sales Manager approval."
                )

            if not (is_sales_manager or has_approval_override):
                frappe.throw(
                    "Only the configured Sales Manager role can "
                    "approve this quotation."
                )

        # Management approval
        else:

            if old_state != pending_management:
                frappe.throw(
                    "This quotation requires Sales Manager and "
                    "Management approval."
                )

            if not (is_management or has_approval_override):
                frappe.throw(
                    "Only the configured Management role can "
                    "approve this quotation."
                )

    # --------------------------------------------------
    # REJECTION ENFORCEMENT
    # --------------------------------------------------

    if new_state == rejected_state:

        if old_state == pending_sales_manager:

            if not (is_sales_manager or has_approval_override):
                frappe.throw(
                    "Only the configured Sales Manager role can "
                    "reject this quotation."
                )

        elif old_state == pending_management:

            if not (is_management or has_approval_override):
                frappe.throw(
                    "Only the configured Management role can "
                    "reject this quotation."
                )


def validate_quotation_discount(doc, settings, roles):
    """Validate discounts using configured discount policies."""

    user = frappe.session.user

    # Administrator bypass
    if user == "Administrator":
        return

    # Find policies matching the user's roles
    matching_policies = [
        policy
        for policy in settings.discount_policies
        if policy.role and policy.role in roles
    ]

    # No discount policy is needed when no discount is applied.
    # Otherwise, the user must have a matching policy.

    # Unrestricted discount access
    if any(
        policy.unrestricted_discount
        for policy in matching_policies
    ):
        return

    # Determine the highest permitted discount among matching roles
    max_discount = max(
        (
            flt(policy.maximum_discount)
            for policy in matching_policies
        ),
        default=None
    )

    # --------------------------------------------------
    # ITEM-LEVEL DISCOUNT VALIDATION
    # --------------------------------------------------

    for item in doc.items:

        item_discount = flt(item.discount_percentage)

        # Detect discounts applied through a reduced item rate
        price_list_rate = flt(item.price_list_rate)
        item_rate = flt(item.rate)

        if price_list_rate > 0 and item_rate < price_list_rate:

            calculated_discount = (
                (price_list_rate - item_rate)
                / price_list_rate
            ) * 100

            item_discount = max(
                item_discount,
                calculated_discount
            )

        if item_discount > 0:

            if max_discount is None:
                frappe.throw(
                    "No discount policy is configured for your role."
                )

            if item_discount > max_discount:
                frappe.throw(
                    f"Item {item.item_code}: Your maximum permitted "
                    f"discount is {max_discount}%."
                )

    # --------------------------------------------------
    # QUOTATION-LEVEL DISCOUNT VALIDATION
    # --------------------------------------------------

    overall_discount = flt(doc.additional_discount_percentage)

    # Account for a fixed discount amount as well
    discount_amount = flt(doc.discount_amount)

    if discount_amount:

        if doc.apply_discount_on == "Net Total":
            discount_base = flt(doc.net_total)
        elif doc.apply_discount_on == "Grand Total":
            discount_base = flt(doc.grand_total)
        else:
            discount_base = flt(doc.total)

        if discount_base > 0:

            calculated_percentage = (
                discount_amount / discount_base
            ) * 100

            overall_discount = max(
                overall_discount,
                calculated_percentage
            )

    if overall_discount > 0:

        if max_discount is None:
            frappe.throw(
                "No discount policy is configured for your role."
            )

        if overall_discount > max_discount:
            frappe.throw(
                f"Quotation-level discount cannot exceed "
                f"{max_discount}% for your role."
            )
