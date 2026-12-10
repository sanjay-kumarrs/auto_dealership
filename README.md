### Auto Dealership

this is a automobile dealership and spare parts app

### Installation

You can install this app using the [bench](https://github.com/frappe/bench) CLI:

```bash
cd $PATH_TO_YOUR_BENCH
bench get-app $URL_OF_THIS_REPO --branch develop
bench install-app auto_dealership
```

### Contributing

This app uses `pre-commit` for code formatting and linting. Please [install pre-commit](https://pre-commit.com/#installation) and enable it for this repository:

```bash
cd apps/auto_dealership
pre-commit install
```

Pre-commit is configured to use the following tools for checking and formatting your code:

- ruff
- eslint
- prettier
- pyupgrade

### CI

This app can use GitHub Actions for CI. The following workflows are configured:

- CI: Installs this app and runs unit tests on every push to `develop` branch.
- Linters: Runs [Frappe Semgrep Rules](https://github.com/frappe/semgrep-rules) and [pip-audit](https://pypi.org/project/pip-audit/) on every pull request.


### License

mit

# Prime Auto Solutions ERPNext – Complete Frontend UI/UX Development from Scratch
I am developing an Automobile Dealership ERP System using the Frappe Framework and ERPNext v15.
The project is for **Prime Auto Solutions (PAS)**.
I have already implemented the backend functionality, including DocTypes, workflows, validations, permissions, reports, business logic, and customizations.

However, I have removed the previous frontend implementation. I now want to develop a completely new, modern, professional frontend from scratch while integrating it with the existing ERPNext backend.
## 1. Project Environment
- ERPNext Version: 15.121.6
- Frappe Version: 15.121.3
- Custom App: `auto_dealership`
- Site: `dealership.localhost`
- Company: Prime Auto Solutions
- Company Abbreviation: PAS
- Currency: INR
- Development Environment: WSL2 Ubuntu
- Bench Directory: `~/frappe-bench`
The backend is substantially completed and functional.
The frontend must be developed on top of the existing backend without changing its business logic or database structure.
## 2. Important Instructions
Before writing any code:
1. Inspect the entire existing `auto_dealership` application codebase.
2. Identify the current app structure and determine where the new frontend should be implemented.
3. Inspect all existing DocTypes, custom fields, workflows, hooks, APIs, reports, and permissions.
4. Understand how the backend business processes work.
5. Identify the required frontend pages and their relationships.
6. Determine the best frontend architecture compatible with the existing Frappe Framework and ERPNext v15 environment.
7. Prepare a complete frontend development plan.

**Do not modify backend business logic, API signatures, DocTypes, workflows, database structures, validations, or permissions.**

Do not recreate existing backend functionality in the frontend.

The objective is to build a completely new frontend that consumes and interacts with the existing backend.

## 3. Existing Business Modules

The dealership application includes the following modules.

### CRM
- Lead Management
- Lead Sources
- Enquiry Categories
- Lead Assignment
- Lead Follow-ups
- Opportunity Management
- Opportunity Pipeline
- Lead Conversion
- Communication History

### Customer Management
- Customer Profiles
- Customer Categories
- Customer Contact Information
- Customer Account Manager
- Customer Address Management
- Customer Sales History

### Selling
- Vehicle and Product Management
- Customer Category-Based Pricing
- Quotation Management
- Quotation Approval Workflow
- Discount Approval Rules
- Sales Order Management
- Salesperson Allocation
- Sales Delivery
- Sales Invoice
- Payment Management
- Payment Terms
- Salesperson Incentives

### Buying
- Supplier Management
- Material Requests
- Request for Quotations
- Supplier Quotations
- Supplier Quotation Comparison
- Purchase Order Management
- Purchase Order Approval Workflow
- Purchase Receipt
- Purchase Invoice
- Supplier Payment
- Purchase Reporting

## 4. Existing ERPNext DocTypes

The frontend must integrate with the following existing DocTypes wherever relevant.

### CRM
- Lead
- Lead Source
- Lead Assignment Rule
- Opportunity
- ToDo
- Communication
- Contact
- Address

### Customer Management
- Customer
- Customer Group
- Contact
- Address
- Communication

### Selling
- Item
- Item Group
- Customer Group
- Price List
- Item Price
- Pricing Rule
- Quotation
- Quotation Item
- Sales Order
- Sales Order Item
- Sales Person
- Sales Team
- Sales Invoice
- Payment Terms Template
- Payment Entry

### Buying
- Supplier
- Supplier Group
- Material Request
- Material Request Item
- Request for Quotation
- Request for Quotation Item
- Supplier Quotation
- Supplier Quotation Item
- Purchase Order
- Purchase Order Item
- Purchase Receipt
- Purchase Receipt Item
- Purchase Invoice
- Purchase Invoice Item
- Payment Entry
- Warehouse
- Stock Entry

### Custom DocTypes
- Dealership Selling Settings
- Dealership Discount Policy
- Dealership Incentive Slab
- Dealership Buying Settings

Inspect the actual DocType metadata and configuration before integrating them.

Do not assume every DocType needs a dedicated frontend page.

## 5. Frontend Design Objectives

Build a modern, professional, enterprise-level dealership ERP interface.

The frontend should have:

### Main Layout
- Modern header
- Sidebar navigation
- Breadcrumbs
- Page titles
- User profile and session information
- Notifications, where supported
- Consistent page layout
- Responsive sidebar
- Unified design system

### Dashboard

Create a dealership dashboard containing relevant business statistics and quick navigation.

Possible dashboard cards:

- Total Leads
- Open Opportunities
- Pending Follow-ups
- Total Customers
- Total Quotations
- Pending Quotation Approvals
- Total Sales Orders
- Total Sales
- Pending Purchase Orders
- Purchase Orders Awaiting Approval
- Total Suppliers

Additional sections:
- Recent Leads
- Recent Opportunities
- Recent Quotations
- Recent Sales Orders
- Recent Purchase Orders
- Pending Approvals
- Sales Performance
- Buying Performance

Use actual backend data and existing reports.

Do not display fabricated statistics or hardcoded business data.

## 6. Main Navigation

Create a clear and consistent navigation structure.

### Dashboard

### CRM
- Leads
- Lead Follow-ups
- Opportunities
- Opportunity Pipeline
- CRM Reports

### Customers
- Customer List
- Customer Categories
- Customer Details
- Customer Sales History

### Selling
- Items and Vehicles
- Quotations
- Pending Quotation Approvals
- Sales Orders
- Sales Invoices
- Payments
- Selling Reports

### Buying
- Suppliers
- Material Requests
- Request for Quotations
- Supplier Quotations
- Supplier Quotation Comparison
- Purchase Orders
- Pending Purchase Approvals
- Purchase Receipts
- Purchase Invoices
- Payments
- Buying Reports
### Reports
- CRM Reports
- Customer Reports
- Selling Reports
- Buying Reports
### Settings
- Dealership Selling Settings
- Dealership Buying Settings
- Other relevant configuration pages, depending on user permissions

Navigation should be intuitive, with active page highlighting, collapsible sections, and appropriate role-based visibility.

## 7. Workflow and Status Visibility

One of the most important frontend requirements is displaying actual ERPNext workflow states and document statuses.

The frontend must clearly show:

- Draft
- Submitted
- Pending Approval
- Pending Sales Manager Approval
- Pending Purchase Manager Approval
- Pending Management Approval
- Approved
- Rejected
- Completed
- Cancelled
- Closed

Use the actual workflow states configured in the backend.

Do not hardcode workflow thresholds, role names, or business approval logic.

### Quotation Workflow

Display:
- Quotation Number
- Customer
- Quotation Value
- Discount
- Document Status
- Current Workflow State
- Approval Status
- Pending Approver
- Available Actions

### Purchase Order Workflow

Display:
- Purchase Order Number
- Supplier
- Order Value
- Ordered Items
- Ordered Quantity
- Received Quantity
- Remaining Quantity
- Document Status
- Workflow State
- Approval Status
- Pending Approver
- Available Actions

Do not recreate approval rules in frontend JavaScript.

Use existing ERPNext workflows and backend validation.

## 8. Forms and Tables

### Forms
- Modern form layouts
- Clear field labels
- Logical grouping
- Required field indicators
- Read-only fields where appropriate
- Workflow state display
- Validation feedback
- Consistent Save, Submit, Approve, Reject, and Cancel buttons
- Related document navigation

### Tables
- Professional data tables
- Search
- Sorting
- Filters
- Pagination
- Status badges
- Action menus
- Empty states
- Loading indicators
- Error handling
- Responsive layouts

The frontend should make it easy to manage large numbers of business records.

## 9. User Roles and Role-Based Interface

The application includes these roles:

- Sales User
- Sales Manager
- Purchase User
- Purchase Manager
- Dealership Management
- System Manager

The frontend should adapt navigation and available actions based on the current user's permissions.

### Sales User
- Leads
- Assigned Opportunities
- Follow-up Activities
- Quotations
- Sales Orders
- Relevant Sales Reports

### Sales Manager
- Sales Management
- Lead and Opportunity Review
- Quotation Approvals
- Sales Reports
- Salesperson Performance

### Purchase User
- Material Requests
- Request for Quotations
- Supplier Quotations
- Purchase Orders
- Buying Operations

### Purchase Manager
- Purchase Management
- Purchase Order Approvals
- Supplier Quotations
- Buying Reports

### Dealership Management
- Management-Level Record Visibility
- Management Approvals
- Customer and Sales History
- Business Reports

### System Manager
- Administrative Access
- Configuration
- Workflow Management
- Permission Management

Inspect the actual permissions and role assignments before implementing role-specific behavior.

Frontend visibility must not replace backend permission enforcement.

## 10. Existing Reports

Integrate existing reports into the frontend.

### CRM Reports
- Dealership Lead Overview
- Leads by Salesperson
- Pending Follow-Up Report
- Converted Leads Report
- Open Opportunity Report
- Opportunity Pending Follow-Up Report
- Lost Opportunity Report

### Selling Reports
- Salesperson Performance and Incentive Report
- Dealership Quotation Status Report
- Sales Orders by Customer Category Report

### Buying Reports
- Purchase Order Pending Receipt Report
- Supplier Purchase Value Report
- Supplier Quotation Comparison

Use the existing reports and their configured permissions.

Do not duplicate report logic unnecessarily.

## 11. Technical Requirements

Use a frontend architecture compatible with Frappe Framework and ERPNext v15.

Inspect the existing app structure before selecting the implementation approach.

Possible approaches may include:
- Frappe Web Pages
- Frappe Portal Pages
- Custom HTML, CSS, and JavaScript
- A separate frontend application integrated with Frappe APIs, if appropriate for the existing environment

Do not choose a separate frontend framework without first evaluating the current project structure and deployment requirements.

### API Integration

Use supported Frappe APIs and existing backend functionality.

The frontend should:
- Retrieve DocType records
- Create and update documents
- Submit documents
- Execute valid workflow transitions
- Retrieve report data
- Display linked document information
- Handle API errors properly
- Respect backend permissions

Do not modify existing API signatures or introduce unnecessary new backend endpoints.

Do not bypass server-side validations, permissions, or workflow restrictions.

## 12. Visual Design System

Create a unified design system for the entire application.

Include:
- Professional dealership ERP color palette
- Consistent typography
- Header and sidebar styling
- Dashboard cards
- Status badges
- Form components
- Table components
- Buttons
- Dropdowns
- Modals
- Notifications
- Loading states
- Empty states
- Error states

The application should feel like a polished commercial ERP product rather than a collection of separate pages.

Keep the design consistent across CRM, Customers, Selling, Buying, and Reports.

## 13. Responsive Design

The frontend should work correctly on:

- Desktop
- Laptop
- Tablet
- Mobile

Ensure:
- Sidebar adapts to smaller screens
- Tables remain usable
- Forms are responsive
- Dashboard cards rearrange appropriately
- Navigation remains accessible
- Buttons are usable on touch devices

## 14. Implementation Approach

Work in phases.

### Phase 1 – Codebase Analysis

Inspect the entire application and present:

1. Existing backend architecture
2. Existing app folder structure
3. Existing DocTypes and customizations
4. Existing workflows
5. Existing APIs and methods
6. Existing permissions and roles
7. Required frontend pages
8. Proposed frontend architecture
9. Proposed navigation structure
10. Proposed design system
11. Files and folders to create
12. Potential technical risks

Do not modify any code during this phase.

### Phase 2 – Frontend Design Proposal

Present:
- Page structure
- Dashboard layout
- Navigation design
- Color palette
- Typography
- Component structure
- Form design
- Table design
- Workflow status presentation
- Role-based navigation
- Responsive design strategy

Wait for my approval before implementation.

### Phase 3 – Frontend Development

After approval:

1. Create the frontend structure.
2. Implement the common layout.
3. Implement the sidebar and header.
4. Implement dashboard.
5. Implement CRM pages.
6. Implement Customer Management pages.
7. Implement Selling pages.
8. Implement Buying pages.
9. Implement Reports navigation and pages.
10. Implement workflow state and approval visibility.
11. Implement role-specific navigation and actions.
12. Improve responsive behavior.

Develop one module at a time.

### Phase 4 – Testing

Test every frontend page.

Verify:
- Page loading
- Navigation
- API integration
- Record retrieval
- Record creation
- Record editing
- Document submission
- Workflow actions
- Approval status visibility
- Role-based access
- Reports and filters
- Error handling
- Responsive layouts

Test using:
- Sales User
- Sales Manager
- Purchase User
- Purchase Manager
- Dealership Management
- System Manager

Ensure the new frontend does not break any existing backend functionality.

## 15. How I Want You to Work

I want to develop this project step by step.

First inspect the complete existing codebase and understand the backend.

Then propose the frontend architecture and design.

Wait for approval before making changes.

After approval, implement the frontend from scratch, one module at a time.

Provide:
- Exact file paths
- Complete code when needed
- Clear implementation explanations
- Testing instructions
- Root cause analysis for issues
- Practical debugging guidance

Do not make unnecessary backend changes.

Do not generate the entire frontend in one uncontrolled step.

**Start with Phase 1: Inspect the existing ERPNext dealership application and propose a complete frontend architecture and UI/UX design. Do not modify any files until I approve the proposal.**

The goal is to create a modern, responsive, professional dealership ERP frontend that integrates seamlessly with the existing ERPNext v15 backend and preserves all implemented functionality.
