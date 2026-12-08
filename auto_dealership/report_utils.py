
import frappe


def existing_fields(doctype, candidates):
    """Return only fields that exist in the specified DocType."""
    meta = frappe.get_meta(doctype)

    return [
        field
        for field in candidates
        if field == "name" or meta.has_field(field)
    ]


def report_columns(field_specs, available_fields):
    """Build report columns for available fields."""
    columns = []

    for fieldname, label, fieldtype, width, options in field_specs:
        if fieldname not in available_fields:
            continue

        column = {
            "fieldname": fieldname,
            "label": label,
            "fieldtype": fieldtype,
            "width": width
        }

        if options:
            column["options"] = options

        columns.append(column)

    return columns
