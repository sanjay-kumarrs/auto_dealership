
import frappe


def execute(filters=None):
    filters = frappe._dict(filters or {})

    columns = get_columns()
    data = get_data(filters)

    return columns, data


def get_columns():
    return [
        {
            "label": "Supplier",
            "fieldname": "supplier",
            "fieldtype": "Link",
            "options": "Supplier",
            "width": 180,
        },
        {
            "label": "Supplier Group",
            "fieldname": "supplier_group",
            "fieldtype": "Link",
            "options": "Supplier Group",
            "width": 160,
        },
        {
            "label": "Purchase Order Count",
            "fieldname": "purchase_order_count",
            "fieldtype": "Int",
            "width": 150,
        },
        {
            "label": "Ordered Value (Excl. Taxes)",
            "fieldname": "ordered_value",
            "fieldtype": "Currency",
            "width": 190,
        },
        {
            "label": "Received Value (Excl. Taxes)",
            "fieldname": "received_value",
            "fieldtype": "Currency",
            "width": 190,
        },
        {
            "label": "Billed Value (Excl. Taxes)",
            "fieldname": "billed_value",
            "fieldtype": "Currency",
            "width": 180,
        },
    ]


def get_data(filters):
    conditions = ["po.docstatus = 1"]
    values = {}

    if filters.get("from_date"):
        conditions.append("po.transaction_date >= %(from_date)s")
        values["from_date"] = filters.from_date

    if filters.get("to_date"):
        conditions.append("po.transaction_date <= %(to_date)s")
        values["to_date"] = filters.to_date

    if filters.get("supplier"):
        conditions.append("po.supplier = %(supplier)s")
        values["supplier"] = filters.supplier

    if filters.get("supplier_group"):
        conditions.append("supplier.supplier_group = %(supplier_group)s")
        values["supplier_group"] = filters.supplier_group

    if filters.get("company"):
        conditions.append("po.company = %(company)s")
        values["company"] = filters.company

    where_clause = " AND ".join(conditions)

    return frappe.db.sql(
        f"""
        WITH receipt_by_po AS (
            SELECT
                pri.purchase_order,
                SUM(COALESCE(pri.base_net_amount, 0)) AS received_value
            FROM `tabPurchase Receipt Item` pri
            INNER JOIN `tabPurchase Receipt` pr
                ON pr.name = pri.parent
            WHERE
                pr.docstatus = 1
                AND pri.purchase_order IS NOT NULL
            GROUP BY pri.purchase_order
        ),

        invoice_by_po AS (
            SELECT
                pii.purchase_order,
                SUM(COALESCE(pii.base_net_amount, 0)) AS billed_value
            FROM `tabPurchase Invoice Item` pii
            INNER JOIN `tabPurchase Invoice` pi
                ON pi.name = pii.parent
            WHERE
                pi.docstatus = 1
                AND pii.purchase_order IS NOT NULL
            GROUP BY pii.purchase_order
        )

        SELECT
            po.supplier,
            supplier.supplier_group,
            COUNT(DISTINCT po.name) AS purchase_order_count,
            SUM(COALESCE(po.base_net_total, 0)) AS ordered_value,
            SUM(COALESCE(receipt_by_po.received_value, 0))
                AS received_value,
            SUM(COALESCE(invoice_by_po.billed_value, 0))
                AS billed_value

        FROM `tabPurchase Order` po

        INNER JOIN `tabSupplier` supplier
            ON supplier.name = po.supplier

        LEFT JOIN receipt_by_po
            ON receipt_by_po.purchase_order = po.name

        LEFT JOIN invoice_by_po
            ON invoice_by_po.purchase_order = po.name

        WHERE {where_clause}

        GROUP BY
            po.supplier,
            supplier.supplier_group

        ORDER BY ordered_value DESC
        """,
        values,
        as_dict=True,
    )
