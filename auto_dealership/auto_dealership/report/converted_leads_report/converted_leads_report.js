
frappe.query_reports["Converted Leads Report"] = {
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
            options: "\nIndividual\nVehicle Dealer\nCorporate\nGovernment"
        }
    ]
};
