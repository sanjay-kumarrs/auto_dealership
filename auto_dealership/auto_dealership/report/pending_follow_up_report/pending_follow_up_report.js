
frappe.query_reports["Pending Follow-Up Report"] = {
    filters: [
        {
            fieldname: "from_date",
            label: "From Date",
            fieldtype: "Date"
        },
        {
            fieldname: "to_date",
            label: "To Date",
            fieldtype: "Date"
        },
        {
            fieldname: "assigned_to",
            label: "Assigned To",
            fieldtype: "Link",
            options: "User",
            get_query: function () {
                return {
                    filters: {
                        enabled: 1
                    }
                };
            }
        },
        {
            fieldname: "follow_up_status",
            label: "Follow-up Status",
            fieldtype: "Select",
            options: [
                "All",
                "Overdue",
                "Today",
                "Upcoming"
            ],
            default: "All"
        }
    ]
};
