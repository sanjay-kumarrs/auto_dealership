
import frappe


def validate_quotation_approval(doc, method=None):
    # Always validate discounts first, including low-value quotations
    validate_quotation_discount(doc)

    user = frappe.session.user
    roles = frappe.get_roles(user)

import frappe
from frappe.utils import flt


def get_dealership_settings():
    """Fetch dealership selling configuration."""

    if not frappe.db.exists(
        "Dealership Selling Settings", "Default"
    ):
        frappe.throw(
            "Dealership Selling Settings record 'Default' does not exist."
        )

    return frappe.get_doc(
        "Dealership Selling Settings", "Default"
    )


def validate_quotation_approval(doc, method=None):
    """Validate quotation approval using configured limits and roles."""

    settings = get_dealership_settings()

    user = frappe.session.user
    roles = frappe.get_roles(user)

    is_admin = user == "Administrator"

    sales_manager_role = settings.sales_manager_role
    management_role = settings.management_role

    is_sales_manager = (
        sales_manager_role and sales_manager_role in roles
    )

    is_management = (
        management_role and management_role in roles
    )

    direct_limit = flt(settings.direct_approval_limit)
    manager_limit = flt(settings.sales_manager_approval_limit)

    pending_sales_manager = settings.pending_sales_manager_state
    pending_management = settings.pending_management_state
    approved_state = settings.approved_state
    rejected_state = settings.rejected_state

    old_doc = doc.get_doc_before_save()
    old_state = old_doc.workflow_state if old_doc else ""

    new_state = doc.workflow_state
    amount = flt(doc.grand_total)

    # Validate discounts for every quotation
    validate_quotation_discount(doc, settings, roles)

    # MANAGEMENT ESCALATION
    if new_state == pending_management:

        if amount <= manager_limit:
            frappe.throw(
                "Management approval is required only for quotations "
                "above the configured Sales Manager approval limit."
            )

        if old_state != pending_sales_manager:
            frappe.throw(
                "Quotation must first be reviewed by the Sales Manager."
            )

        if not (is_sales_manager or is_admin):
            frappe.throw(
                "Only the configured Sales Manager role can "
                "forward a quotation to Management."
            )

    # APPROVAL ENFORCEMENT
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

            if not (is_sales_manager or is_admin):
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

            if not (is_management or is_admin):
                frappe.throw(
                    "Only the configured Management role can "
                    "approve this quotation."
                )

    # REJECTION ENFORCEMENT
    if new_state == rejected_state:

        if old_state == pending_sales_manager:

            if not (is_sales_manager or is_admin):
                frappe.throw(
                    "Only the configured Sales Manager role can "
                    "reject this quotation."
                )

        elif old_state == pending_management:

            if not (is_management or is_admin):
                frappe.throw(
                    "Only the configured Management role can "
                    "reject this quotation."
                )


def validate_quotation_discount(doc, settings, roles):
    """Validate item and quotation discounts using configured policies."""

    user = frappe.session.user

    if user == "Administrator":
        return

    matching_policies = [
        policy
        for policy in settings.discount_policies
        if policy.role and policy.role in roles
    ]

    # Find the highest applicable discount
    if any(
        policy.unrestricted_discount
        for policy in matching_policies
    ):
        return

    max_discount = max(
        (
            flt(policy.maximum_discount)
            for policy in matching_policies
        ),
        default=None
    )

    # Check whether any discount has actually been applied
    for item in doc.items:

        item_discount = flt(item.discount_percentage)

        if item.price_list_rate and item.rate < item.price_list_rate:

            calculated_discount = (
                (flt(item.price_list_rate) - flt(item.rate))
                / flt(item.price_list_rate)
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

    # Quotation-level percentage discount
    overall_discount = flt(doc.additional_discount_percentage)

    # Also account for a fixed discount amount
    if flt(doc.discount_amount):

        if doc.apply_discount_on == "Net Total":
            discount_base = flt(doc.net_total)
        else:
            discount_base = flt(doc.total)

        if discount_base:
            amount_discount_percentage = (
                flt(doc.discount_amount) / discount_base
            ) * 100

            overall_discount = max(
                overall_discount,
                amount_discount_percentage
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


def validate_quotation_discount(doc, method=None):
    user = frappe.session.user
    roles = frappe.get_roles(user)

    # Management and Administrator have unrestricted discounts
    if (
        user == "Administrator"
        or "Dealership Management" in roles
    ):
        return

    # Set discount limit based on role
    if "Sales Manager" in roles:
        max_discount = 15
    elif "Sales User" in roles:
        max_discount = 5
    else:
        return

    # Check item-level discounts
    for item in doc.items:
        item_discount = item.discount_percentage or 0

        # Detect a discount applied by lowering the item rate
        if item.price_list_rate and item.rate < item.price_list_rate:
            calculated_discount = (
                (item.price_list_rate - item.rate)
                / item.price_list_rate
            ) * 100

            item_discount = max(
                item_discount,
                calculated_discount
            )

        if item_discount > max_discount:
            frappe.throw(
                f"Item {item.item_code}: Discount cannot exceed "
                f"{max_discount}% for your role."
            )

    # Check quotation-level additional discount
    overall_discount = doc.additional_discount_percentage or 0

    if overall_discount > max_discount:
        frappe.throw(
            f"Quotation-level discount cannot exceed "
            f"{max_discount}% for your role."
        )
