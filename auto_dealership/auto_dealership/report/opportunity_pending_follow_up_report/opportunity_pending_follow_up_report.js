
frappe.query_reports["Opportunity Pending Follow-Up Report"] = {
    filters: [
        {
            fieldname: "from_date",
            label: __("From Follow-Up Date"),
            fieldtype: "Date",
        },
        {
            fieldname: "to_date",
            label: __("To Follow-Up Date"),
            fieldtype: "Date",
        },
        {
            fieldname: "owner",
            label: __("Opportunity Owner"),
            fieldtype: "Link",
            options: "User",
        },
    ],
};
