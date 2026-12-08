
frappe.query_reports["Dealership Lead Overview"] = {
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
            fieldname: "source",
            label: "Lead Source",
            fieldtype: "Link",
            options: "Lead Source"
        },
        {
            fieldname: "category",
            label: "Enquiry Category",
            fieldtype: "Select",
            options: [
                "",
                "Individual",
                "Vehicle Dealer",
                "Corporate",
                "Government"
            ]
        }
    ]
};
