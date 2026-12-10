from unittest.mock import patch

import frappe
from frappe.tests.utils import FrappeTestCase

from auto_dealership.events.quotation import validate_quotation_discount


class TestQuotationDiscount(FrappeTestCase):
	def test_grand_total_discount_does_not_trigger_item_discount_limit(self):
		doc = frappe._dict(
			{
				"items": [
					frappe._dict(
						{
							"item_code": "ACC-001",
							"discount_percentage": 0,
							"price_list_rate": 100,
							"rate": 100,
						}
					)
				],
				"additional_discount_percentage": 0,
				"discount_amount": 50,
				"apply_discount_on": "Grand Total",
				"grand_total": 1000,
				"total": 500,
				"net_total": 500,
			}
		)
		settings = frappe._dict(
			{
				"discount_policies": [
					frappe._dict(
						{
							"role": "Sales User",
							"unrestricted_discount": 0,
							"maximum_discount": 5,
						}
					)
				]
			}
		)

		with patch.object(frappe.session, "user", "discount-test@example.com"):
			validate_quotation_discount(doc, settings, ["Sales User"])

	def test_item_discount_over_limit_is_rejected(self):
		doc = frappe._dict(
			{
				"items": [
					frappe._dict(
						{
							"item_code": "ACC-001",
							"discount_percentage": 0,
							"price_list_rate": 100,
							"rate": 90,
						}
					)
				],
				"additional_discount_percentage": 0,
				"discount_amount": 0,
				"apply_discount_on": "Grand Total",
				"grand_total": 1000,
				"total": 1000,
				"net_total": 1000,
			}
		)
		settings = frappe._dict(
			{
				"discount_policies": [
					frappe._dict(
						{
							"role": "Sales User",
							"unrestricted_discount": 0,
							"maximum_discount": 5,
						}
					)
				]
			}
		)

		with patch.object(frappe.session, "user", "discount-test@example.com"):
			with self.assertRaises(frappe.ValidationError):
				validate_quotation_discount(doc, settings, ["Sales User"])
