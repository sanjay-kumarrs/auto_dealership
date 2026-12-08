
frappe.query_reports["Open Opportunity Report"] = {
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
            fieldname: "opportunity_owner",
            label: "Opportunity Owner",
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
            fieldname: "sales_stage",
            label: "Sales Stage",
            fieldtype: "Select",
            options: [
                "",
                "Prospecting",
                "Qualification",
                "Needs Analysis",
                "Value Proposition",
                "Proposal/Price Quote",
                "Negotiation/Review",
                "Converted"
            ]
        },
        {
            fieldname: "source",
            label: "Source",
            fieldtype: "Link",
            options: "Lead Source"
        }
    ]
};
