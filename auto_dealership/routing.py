import frappe


def redirect_non_admin_desk_users():
	"""Keep portal users out of Desk while preserving Desk for administrators."""
	path = (frappe.request.path or "").rstrip("/")
	if not (path == "/app" or path.startswith("/app/") or path == "/desk" or path.startswith("/desk/")):
		return
	if frappe.session.user == "Guest":
		return
	if frappe.session.user in {"Administrator", "Admin"} or "System Manager" in frappe.get_roles():
		return
	frappe.local.flags.redirect_location = "/dealership"
	raise frappe.Redirect
