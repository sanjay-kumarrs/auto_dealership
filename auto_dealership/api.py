import frappe
import erpnext
from frappe.utils import nowdate


@frappe.whitelist()
def get_new_doc_defaults(doctype: str):
	"""Return the current user's normal Frappe defaults for a new portal document."""
	# This only initializes a blank form. The eventual insert/save is still
	# authorized by Frappe's normal document permission checks.
	if not frappe.db.exists("DocType", doctype):
		frappe.throw(f"Unknown DocType: {doctype}")
	if not (frappe.has_permission(doctype, "create") or frappe.has_permission(doctype, "read")):
		frappe.throw("You do not have access to this resource.", frappe.PermissionError)

	doc = frappe.new_doc(doctype)
	meta = doc.meta
	if meta.has_field("company") and not doc.get("company"):
		try:
			company = erpnext.get_default_company()
			if company and frappe.has_permission("Company", "read", doc=company, throw=False):
				doc.company = company
		except Exception:
			pass
		if not doc.get("company"):
			try:
				companies = frappe.get_list("Company", fields=["name"], limit_page_length=1)
			except Exception:
				companies = []
			if companies:
				doc.company = companies[0].name

	company_currency = None
	if doc.get("company"):
		try:
			company_currency = frappe.get_cached_value("Company", doc.company, "default_currency")
		except Exception:
			pass

	if meta.has_field("currency") and not doc.get("currency"):
		doc.currency = company_currency or "INR"
	if meta.has_field("transaction_date") and not doc.get("transaction_date"):
		doc.transaction_date = nowdate()
	if meta.has_field("posting_date") and not doc.get("posting_date"):
		doc.posting_date = nowdate()
	if meta.has_field("selling_price_list") and not doc.get("selling_price_list"):
		doc.selling_price_list = frappe.db.get_single_value("Selling Settings", "selling_price_list")
	if meta.has_field("buying_price_list") and not doc.get("buying_price_list"):
		doc.buying_price_list = frappe.db.get_single_value("Buying Settings", "buying_price_list")
	set_missing_values = getattr(doc, "set_missing_values", None)
	if callable(set_missing_values):
		try:
			set_missing_values()
		except Exception:
			pass
	if meta.has_field("conversion_rate") and not (doc.get("conversion_rate") or 0):
		if not company_currency or doc.get("currency") == company_currency:
			doc.conversion_rate = 1
		else:
			try:
				from erpnext.setup.utils import get_exchange_rate

				doc.conversion_rate = get_exchange_rate(
					doc.currency, company_currency, doc.get("transaction_date") or doc.get("posting_date")
				) or 1
			except Exception:
				doc.conversion_rate = 1
	if meta.has_field("plc_conversion_rate") and not (doc.get("plc_conversion_rate") or 0):
		price_list_currency = doc.get("price_list_currency")
		if not price_list_currency:
			price_list_field = "selling_price_list" if meta.has_field("selling_price_list") else "buying_price_list"
			price_list = doc.get(price_list_field)
			if price_list:
				price_list_currency = frappe.db.get_value("Price List", price_list, "currency")
				doc.price_list_currency = price_list_currency
		if not price_list_currency or price_list_currency == company_currency:
			doc.plc_conversion_rate = 1
		elif company_currency:
			try:
				from erpnext.setup.utils import get_exchange_rate

				doc.plc_conversion_rate = get_exchange_rate(
					price_list_currency,
					company_currency,
					doc.get("transaction_date") or doc.get("posting_date"),
					"for_selling" if meta.has_field("selling_price_list") else "for_buying",
				) or 1
			except Exception:
				doc.plc_conversion_rate = 1
	result = doc.as_dict()
	if meta.has_field("posting_time") and result.get("posting_time") is not None:
		result["posting_time"] = str(result["posting_time"])
	return result
