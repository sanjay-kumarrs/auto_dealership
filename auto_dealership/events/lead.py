import re
import frappe


def validate_lead_contact_details(doc, method=None):
    # Validate Mobile Number: exactly 10 digits
    mobile_no = doc.get("mobile_no")

    if mobile_no:
        mobile_no = mobile_no.strip()

        if not re.fullmatch(r"\d{10}", mobile_no):
            frappe.throw(
                "Mobile Number must contain exactly 10 digits."
            )

    # Validate Email uniqueness (case-insensitive)
    email_id = doc.get("email_id")

    if email_id:
        email_id = email_id.strip().lower()

        duplicate = frappe.db.sql("""
            SELECT name
            FROM `tabLead`
            WHERE LOWER(email_id) = %s
            AND name != %s
            LIMIT 1
        """, (email_id, doc.name or ""))

        if duplicate:
            frappe.throw(
                f"Email Address already exists in Lead: {duplicate[0][0]}"
            )