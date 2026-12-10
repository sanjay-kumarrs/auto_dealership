import frappe


def get_context(context):
	context.no_cache = 1
	context.show_sidebar = False
	if frappe.session.user == "Guest":
		frappe.local.flags.redirect_location = "/dealership-login"
		raise frappe.Redirect
