# Auto Dealership

Auto Dealership is a Frappe application for dealership operations. It provides
a dealership portal and custom workflows, validations, permissions, and reports
that work with the ERPNext records on the installed site.

## Features

- Dealership portal pages for CRM, customers, selling, buying, and reports.
- Quotation and purchase-order approval workflows.
- Purchase and sales document navigation, including linked receipts, invoices,
  and payments.
- Custom selling and buying settings, discount policies, and incentive slabs.
- Reports for leads, opportunities, quotations, sales performance, and supplier
  purchases.

The app's website home page is `/dealership-login`. Authenticated users can
open the dealership workspace at `/dealership`. ERPNext permissions and
document workflows remain authoritative.

## Requirements

- A Frappe Bench with Frappe Framework and ERPNext v15 installed.
- Python 3.10 or later.
- Node.js and Yarn versions supported by the installed Bench.

The CI workflow currently tests with Python 3.10 and Node.js 18.

## Installation

From the bench directory, fetch the app and install it on the target site:

```bash
bench get-app <repository-url> --branch <branch>
bench --site <site-name> install-app auto_dealership
bench build --app auto_dealership
bench --site <site-name> migrate
```

Replace the placeholders with the repository URL, branch, and site name for
your environment. Configure the company's roles, workflows, and defaults in
ERPNext and the app's settings DocTypes after installation.

## Development

Install the repository's pre-commit hooks:

```bash
cd apps/auto_dealership
pre-commit install
```

Run the configured formatters and linters:

```bash
pre-commit run --all-files
```

Run the app's Frappe tests from the bench directory:

```bash
bench --site <site-name> run-tests --app auto_dealership
```

## Application structure

| Path | Purpose |
| --- | --- |
| `auto_dealership/www/` | Login and dealership portal pages |
| `auto_dealership/public/dealership/` | Portal JavaScript and stylesheets |
| `auto_dealership/doctype/` | Custom settings, discount, and incentive DocTypes |
| `auto_dealership/events/` | Document validation and approval event handlers |
| `auto_dealership/report/` | Custom query reports |
| `auto_dealership/api.py` | Whitelisted methods used by the app |
| `auto_dealership/permissions.py` | Permission query conditions |

## CI

GitHub Actions runs the app's Frappe test suite on pushes to `develop` and on
pull requests. A separate workflow runs the configured lint and security
checks.

## License

MIT. See [license.txt](license.txt).
