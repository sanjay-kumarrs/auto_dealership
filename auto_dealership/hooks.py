app_name = "auto_dealership"
app_title = "Auto Dealership"
app_publisher = "Sanjay"
app_description = "this is a automobile dealership and spare parts app"
app_email = "kumarssanjayofficial@gmail.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "auto_dealership",
# 		"logo": "/assets/auto_dealership/logo.png",
# 		"title": "Auto Dealership",
# 		"route": "/auto_dealership",
# 		"has_permission": "auto_dealership.api.permission.has_app_permission"
# 	}
# ]

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/auto_dealership/css/auto_dealership.css"
# app_include_js = "/assets/auto_dealership/js/auto_dealership.js"

# include js, css files in header of web template
# web_include_css = "/assets/auto_dealership/css/auto_dealership.css"
# web_include_js = "/assets/auto_dealership/js/auto_dealership.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "auto_dealership/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "auto_dealership/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
home_page = "dealership-login"

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "auto_dealership.utils.jinja_methods",
# 	"filters": "auto_dealership.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "auto_dealership.install.before_install"
# after_install = "auto_dealership.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "auto_dealership.uninstall.before_uninstall"
# after_uninstall = "auto_dealership.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "auto_dealership.utils.before_app_install"
# after_app_install = "auto_dealership.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "auto_dealership.utils.before_app_uninstall"
# after_app_uninstall = "auto_dealership.utils.after_app_uninstall"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "auto_dealership.notifications.get_notification_config"

# Awesome Bar
# -----------
# Extra search results: list of dicts with label, description, route, index.
# route: ["List", "ToDo"], "/desk/docs/some/page", or "https://example.com"
# awesomebar_search = ["auto_dealership.search.awesomebar_results"]

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# DocType Class
# ---------------
# Override standard doctype classes

# override_doctype_class = {
# 	"ToDo": "custom_app.overrides.CustomToDo"
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"auto_dealership.tasks.all"
# 	],
# 	"daily": [
# 		"auto_dealership.tasks.daily"
# 	],
# 	"hourly": [
# 		"auto_dealership.tasks.hourly"
# 	],
# 	"weekly": [
# 		"auto_dealership.tasks.weekly"
# 	],
# 	"monthly": [
# 		"auto_dealership.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "auto_dealership.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "auto_dealership.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "auto_dealership.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["auto_dealership.utils.before_request"]
# after_request = ["auto_dealership.utils.after_request"]

# Job Events
# ----------
# before_job = ["auto_dealership.utils.before_job"]
# after_job = ["auto_dealership.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"auto_dealership.auth.validate"
# ]

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

# Translation
# ------------
# List of apps whose translatable strings should be excluded from this app's translations.
# ignore_translatable_strings_from = []


permission_query_conditions = {
    "Lead": "auto_dealership.permissions.lead_query",
    "Opportunity": "auto_dealership.permissions.opportunity_query",
    "ToDo": "auto_dealership.permissions.todo_query",
    "Event": "auto_dealership.permissions.event_query",
}

has_permission = {
    "Lead": "auto_dealership.permissions.lead_has_permission",
    "Opportunity": "auto_dealership.permissions.opportunity_has_permission",
    "ToDo": "auto_dealership.permissions.todo_has_permission",
    "Event": "auto_dealership.permissions.event_has_permission",
}


doc_events = {
    "Quotation": {
        "validate": "auto_dealership.events.quotation.validate_quotation_approval"
    },
    "Purchase Order": {
        "validate": "auto_dealership.events.purchase_order.validate_purchase_order_approval"
    },
    "Customer": {
    "validate": "auto_dealership.events.customer.validate_corporate_customer_details"
    },

    "Opportunity": {
    "validate": "auto_dealership.events.opportunity.validate_next_followup_date"
    },
    "Lead": {
    "validate": "auto_dealership.events.lead.validate_lead_contact_details"
    }

}

fixtures = [
    {
    "dt": "Custom Field",
    "filters": [
        [
            "name",
            "in",
            [
                "Customer-custom_gst_number",
                "Customer-custom_company_registration_number",
            ],
        ]
    ],
},
]

before_request = ["auto_dealership.routing.redirect_non_admin_desk_users"]
