
frappe.query_reports["Leads by Salesperson"] = {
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
            fieldname: "sales_user",
            label: "Sales User",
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
            fieldname: "source",
            label: "Lead Source",
            fieldtype: "Link",
            options: "Lead Source"
        }
    ]
};
