
frappe.query_reports["Dealership Quotation Status Report"] = {
    filters: [
        {
            fieldname: "from_date",
            label: __("From Date"),
            fieldtype: "Date"
        },
        {
            fieldname: "to_date",
            label: __("To Date"),
            fieldtype: "Date"
        },
        {
            fieldname: "customer",
            label: __("Customer"),
            fieldtype: "Link",
            options: "Customer"
        },
        // {
        //     fieldname: "sales_person",
        //     label: __("Sales Person"),
        //     fieldtype: "Link",
        //     options: "Sales Person"
        // },
        {
            fieldname: "workflow_state",
            label: __("Workflow State"),
            fieldtype: "Select",
            options: [
                "",
                "Draft",
                "Pending Sales Manager",
                "Pending Management",
                "Approved",
                "Rejected"
            ].join("\n")
        }
        
    ]
};
