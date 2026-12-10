import frappe


def get_context(context):
	context.no_cache = 1
	context.show_sidebar = False
	context.full_width = True
	context.no_breadcrumbs = True
	context.body_class = "pas-login-page"
	if frappe.session.user != "Guest":
		frappe.local.flags.redirect_location = "/dealership"
		raise frappe.Redirect
