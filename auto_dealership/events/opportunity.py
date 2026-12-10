
import frappe
from frappe.utils import getdate, today


def validate_next_followup_date(doc, method=None):
    followup_date = doc.get("custom_next_followup_date")

    if followup_date and getdate(followup_date) < getdate(today()):
        frappe.throw(
            "Next Follow-Up Date cannot be in the past. "
            "Please select today or a future date."
        )
