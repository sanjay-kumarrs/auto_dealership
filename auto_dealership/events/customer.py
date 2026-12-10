import frappe


def validate_corporate_customer_details(doc, method=None):
    if doc.customer_group == "Corporate":
        if not doc.custom_gst_number:
            frappe.throw(
                "GST Number is mandatory for Corporate customers."
            )

        if not doc.custom_company_registration_number:
            frappe.throw(
                "Company Registration Number is mandatory "
                "for Corporate customers."
            )
