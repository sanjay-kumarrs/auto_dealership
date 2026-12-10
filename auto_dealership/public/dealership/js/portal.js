(() => {
  const app = document.querySelector("#pas-app");
  const toastNode = document.querySelector("#pas-toast");
  let currentRoles = [];
  let currentUser = "";
  let fieldUid = 0;

  const menu = [
    ["Workspace", [["Dashboard", "⌂", null]]],
    ["CRM", [["Leads", "◉", "Lead"], ["Opportunities", "◎", "Opportunity"], ["Follow-ups", "◷", "ToDo"], ["Events", "◷", "Event"]]],
    ["Customers", [["Customers", "♙", "Customer"], ["Contacts", "▧", "Contact"]]],
    ["Selling", [["Items & Vehicles", "◇", "Item"], ["Quotations", "▤", "Quotation"], ["Sales Orders", "↗", "Sales Order"], ["Delivery Notes", "▤", "Delivery Note"], ["Sales Invoices", "▣", "Sales Invoice"], ["Payments", "＄", "Payment Entry"]]],
    ["Buying", [["Suppliers", "♧", "Supplier"], ["Material Requests", "＋", "Material Request"], ["Request for Quotations", "＋", "Request for Quotation"], ["Supplier Quotations", "⇄", "Supplier Quotation"], ["Purchase Orders", "▣", "Purchase Order"], ["Purchase Receipts", "✓", "Purchase Receipt"], ["Purchase Invoices", "▤", "Purchase Invoice"]]],
    ["Insights", [["Reports", "▥", "Report"]]],
    ["Administration", [["Selling Settings", "⚙", "Dealership Selling Settings"], ["Buying Settings", "⚙", "Dealership Buying Settings"]]],
  ];

  const dtMap = {
    Leads: "Lead",
    Opportunities: "Opportunity",
    "Follow-ups": "ToDo",
    Events: "Event",
    Customers: "Customer",
    Contacts: "Contact",
    "Items & Vehicles": "Item",
    Quotations: "Quotation",
    "Sales Orders": "Sales Order",
    "Delivery Notes": "Delivery Note",
    "Sales Invoices": "Sales Invoice",
    Payments: "Payment Entry",
    Suppliers: "Supplier",
    "Material Requests": "Material Request",
    "Request for Quotations": "Request for Quotation",
    "Supplier Quotations": "Supplier Quotation",
    "Purchase Orders": "Purchase Order",
    "Purchase Receipts": "Purchase Receipt",
    "Purchase Invoices": "Purchase Invoice",
    "Selling Settings": "Dealership Selling Settings",
    "Buying Settings": "Dealership Buying Settings",
  };

  const roleSets = {
    Lead: ["Sales User", "Sales Manager", "Dealership Management", "System Manager"],
    Opportunity: ["Sales User", "Sales Manager", "Dealership Management", "System Manager"],
    ToDo: ["Sales User", "Sales Manager", "Dealership Management", "System Manager"],
    Event: ["Sales User", "Sales Manager", "Dealership Management", "System Manager"],
    Customer: ["Sales User", "Sales Manager", "Dealership Management", "System Manager"],
    Contact: ["Sales User", "Sales Manager", "Dealership Management", "System Manager"],
    Item: ["Sales User", "Sales Manager", "Purchase User", "Purchase Manager", "Stock User", "Stock Manager", "Dealership Management", "System Manager"],
    Quotation: ["Sales User", "Sales Manager", "Dealership Management", "System Manager"],
    "Sales Order": ["Sales User", "Sales Manager", "Dealership Management", "System Manager"],
    "Delivery Note": ["Sales User", "Sales Manager", "Stock User", "Stock Manager", "Dealership Management", "System Manager"],
    "Sales Invoice": ["Sales User", "Sales Manager", "Accounts User", "Accounts Manager", "Dealership Management", "System Manager"],
    "Payment Entry": ["Sales User", "Purchase User", "Accounts User", "Accounts Manager", "Dealership Management", "System Manager"],
    Supplier: ["Purchase User", "Purchase Manager", "Dealership Management", "System Manager"],
    "Material Request": ["Purchase User", "Purchase Manager", "Stock User", "Dealership Management", "System Manager"],
    "Request for Quotation": ["Purchase User", "Purchase Manager", "Dealership Management", "System Manager"],
    "Supplier Quotation": ["Purchase User", "Purchase Manager", "Dealership Management", "System Manager"],
    "Purchase Order": ["Purchase User", "Purchase Manager", "Dealership Management", "System Manager"],
    "Purchase Receipt": ["Purchase User", "Purchase Manager", "Stock User", "Stock Manager", "Dealership Management", "System Manager"],
    "Purchase Invoice": ["Purchase User", "Purchase Manager", "Accounts User", "Accounts Manager", "Dealership Management", "System Manager"],
    "Dealership Selling Settings": ["System Manager"],
    "Dealership Buying Settings": ["System Manager"],
  };

  const reportNames = [
    "Dealership Lead Overview",
    "Leads by Salesperson",
    "Pending Follow-Up Report",
    "Converted Leads Report",
    "Open Opportunity Report",
    "Lost Opportunity",
    "Opportunity Pending Follow-Up Report",
    "Salesperson Performance and Incentive Report",
    "Dealership Quotation Status Report",
    "Sales Orders by Customer Category Report",
    "Sales Order Analysis",
    "Sales Register",
    "Quotation Trends",
    "Purchase Order Pending Receipt Report",
    "Supplier Purchase Value Report",
    "Supplier Quotation Comparison",
    "Accounts Payable",
    "Purchase Order Analysis",
    "Purchase Register",
    "Customer Ledger Summary",
    "Supplier Ledger Summary",
    "Accounts Receivable",
    "Accounts Payable Summary",
    "Stock Balance",
    "Item-wise Sales History",
  ];

  const reportFilterMap = {
    "Dealership Lead Overview": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["enquiry_category", "Enquiry Category", "Select", "\nIndividual\nVehicle Dealer\nCorporate\nGovernment"],
    ],
    "Leads by Salesperson": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["sales_user", "Sales User", "Link", "User"],
      ["source", "Source", "Link", "Lead Source"],
    ],
    "Pending Follow-Up Report": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["assigned_to", "Assigned To", "Link", "User"],
      ["follow_up_status", "Follow-up Status", "Select", "All\nOverdue\nToday\nUpcoming"],
    ],
    "Converted Leads Report": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["source", "Source", "Link", "Lead Source"],
      ["category", "Category", "Select", "\nIndividual\nVehicle Dealer\nCorporate\nGovernment"],
      ["sales_user", "Sales User", "Link", "User"],
    ],
    "Open Opportunity Report": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["opportunity_owner", "Opportunity Owner", "Link", "User"],
      ["source", "Source", "Link", "Lead Source"],
    ],
    "Lost Opportunity": [
      ["company", "Company", "Link", "Company"],
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
    ],
    "Opportunity Pending Follow-Up Report": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["owner", "Owner", "Link", "User"],
    ],
    "Salesperson Performance and Incentive Report": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["sales_person", "Sales Person", "Link", "Sales Person"],
    ],
    "Dealership Quotation Status Report": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["customer", "Customer", "Link", "Customer"],
      ["workflow_state", "Workflow State", "Select", "\nDraft\nPending Sales Manager\nPending Management\nApproved\nRejected"],
      ["sales_person", "Sales Person", "Link", "Sales Person"],
      ["status", "Status", "Data"],
    ],
    "Sales Orders by Customer Category Report": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["customer", "Customer", "Link", "Customer"],
      ["customer_group", "Customer Group", "Link", "Customer Group"],
    ],
    "Quotation Trends": [
      ["company", "Company", "Link", "Company"],
      ["period", "Period", "Select", "Monthly\nQuarterly\nHalf-Yearly\nYearly"],
      ["based_on", "Based On", "Select", "Item\nItem Group\nCustomer\nCustomer Group\nTerritory\nProject"],
    ],
    "Supplier Purchase Value Report": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["supplier", "Supplier", "Link", "Supplier"],
      ["supplier_group", "Supplier Group", "Link", "Supplier Group"],
      ["company", "Company", "Link", "Company"],
    ],
    "Purchase Order Pending Receipt Report": [
      ["company", "Company", "Link", "Company"],
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
    ],
    "Supplier Quotation Comparison": [
      ["company", "Company", "Link", "Company"],
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["request_for_quotation", "Request for Quotation", "Link", "Request for Quotation"],
      ["supplier", "Supplier", "Link", "Supplier"],
    ],
    "Accounts Payable": [
      ["company", "Company", "Link", "Company"],
      ["report_date", "Posting Date", "Date"],
      ["supplier", "Supplier", "Link", "Supplier"],
    ],
    "Accounts Receivable": [
      ["company", "Company", "Link", "Company"],
      ["report_date", "Posting Date", "Date"],
      ["customer", "Customer", "Link", "Customer"],
    ],
    "Accounts Payable Summary": [
      ["company", "Company", "Link", "Company"],
      ["report_date", "Posting Date", "Date"],
    ],
    "Customer Ledger Summary": [
      ["company", "Company", "Link", "Company"],
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
    ],
    "Supplier Ledger Summary": [
      ["company", "Company", "Link", "Company"],
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
    ],
    "Stock Balance": [
      ["company", "Company", "Link", "Company"],
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["warehouse", "Warehouse", "Link", "Warehouse"],
      ["item_code", "Item", "Link", "Item"],
    ],
    "Item-wise Sales History": [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["company", "Company", "Link", "Company"],
      ["item_code", "Item", "Link", "Item"],
      ["customer", "Customer", "Link", "Customer"],
    ],
  };

  const pricedItemParents = new Set([
    "Opportunity",
    "Quotation",
    "Sales Order",
    "Sales Invoice",
    "Delivery Note",
    "Supplier Quotation",
    "Purchase Order",
    "Purchase Receipt",
    "Purchase Invoice",
    "Payment Entry",
  ]);
  const sellingDoctypes = new Set(["Quotation", "Sales Order", "Sales Invoice", "Delivery Note"]);
  const buyingDoctypes = new Set([
    "Supplier Quotation",
    "Purchase Order",
    "Purchase Receipt",
    "Purchase Invoice",
    "Material Request",
  ]);
  const layoutFieldTypes = new Set([
    "Section Break",
    "Column Break",
    "Tab Break",
    "HTML",
    "Button",
    "Fold",
    "Heading",
  ]);
  const numericFieldTypes = new Set(["Int", "Float", "Currency", "Percent"]);
  const priceListDefaultCache = {};
  const metadataCache = {};
  let defaultCompanyCache = null;

  const esc = (x) =>
    String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function todayIso() {
    return new Date().toLocaleDateString("en-CA");
  }

  function daysAgoIso(days) {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toLocaleDateString("en-CA");
  }

  function localDateTimeIso() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function localTimeIso() {
    return new Date().toTimeString().slice(0, 8);
  }

  function responseError(result) {
    if (result._server_messages) {
      try {
        const items = JSON.parse(result._server_messages);
        for (const item of items) {
          try {
            const parsed = typeof item === "string" ? JSON.parse(item) : item;
            if (parsed.message) {
              return String(parsed.message).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
            }
          } catch (_) {
            if (typeof item === "string" && item.trim()) {
              return item.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
            }
          }
        }
      } catch (_) {}
    }
    const raw = result.message || result.exception || "";
    if (raw) {
      return String(raw).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    }
    return "The request could not be completed.";
  }

  function getCsrfToken() {
    return (
      window.frappe?.csrf_token ||
      window.csrf_token ||
      decodeURIComponent(document.cookie.match(/(?:^|;\s*)csrf_token=([^;]+)/)?.[1] || "")
    );
  }

  async function api(path, args = {}, method) {
    const url = path.startsWith("/") ? path : "/api/method/" + path;
    const verb = method || (Object.keys(args).length ? "POST" : "GET");
    const csrf = getCsrfToken();
    const response = await fetch(url, {
      method: verb,
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        ...(verb !== "GET" ? { "X-Frappe-CSRF-Token": csrf } : {}),
      },
      ...(verb !== "GET" ? { body: JSON.stringify(args) } : {}),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.exc) {
      if (response.status === 401 || result.message === "Guest") {
        location.replace("/dealership-login");
        throw new Error("Your session expired.");
      }
      const error = new Error(responseError(result));
      error.status = response.status;
      error.exc = result.exc_type || "";
      if (/permission|not permitted|not allowed|access denied/i.test(error.exc + " " + error.message)) {
        error.message = "You do not have access to this resource.";
      }
      throw error;
    }
    return result.data ?? result.message ?? result;
  }

  function toast(message) {
    toastNode.innerHTML = '<div class="toast">' + esc(message) + "</div>";
    setTimeout(() => toastNode.replaceChildren(), 6000);
  }

  function allowedByRole(dt, roles) {
    return (roleSets[dt] || []).some((r) => roles.includes(r));
  }

  async function start() {
    const user = await api("frappe.auth.get_logged_user");
    if (user === "Guest") return location.replace("/dealership-login");
    currentUser = user;
    let roles = [];
    try {
      roles = await api("frappe.core.doctype.user.user.get_roles", { uid: user });
    } catch (_) {}
    currentRoles = Array.isArray(roles) ? roles : [];
    const isAdmin = ["Administrator", "Admin"].includes(user) || currentRoles.includes("System Manager");

    app.outerHTML =
      '<div id="pas-app" class="app-shell">' +
      '<aside class="sidebar" id="sidebar">' +
      '<div class="brand"><span class="brand-mark">PAS</span><div>PRIME AUTO<small>Dealership workspace</small></div></div>' +
      '<div class="nav-scroll">' +
      menu
        .map(([group, items]) => {
          const allowed = items.filter(([, , dt]) => !dt || dt === "Report" || allowedByRole(dt, currentRoles));
          return allowed.length
            ? '<div class="nav-label">' +
                esc(group) +
                "</div>" +
                allowed
                  .map(
                    ([label, icon]) =>
                      '<button class="nav-btn" title="' +
                      esc(label) +
                      '" data-page="' +
                      esc(label) +
                      '"><span class="nav-icon">' +
                      icon +
                      "</span>" +
                      esc(label) +
                      "</button>"
                  )
                  .join("")
            : "";
        })
        .join("") +
      "</div>" +
      '<div class="sidebar-foot"><div class="user-line"><span class="avatar">' +
      esc(user.slice(0, 2).toUpperCase()) +
      '</span><div class="user-copy"><b>' +
      esc(user) +
      "</b><small>" +
      esc(currentRoles.filter((r) => !["All", "Guest"].includes(r)).slice(0, 2).join(" · ") || "Team member") +
      "</small></div></div></div>" +
      "</aside>" +
      '<main class="main">' +
      '<header class="topbar">' +
      '<div class="top-left"><button id="menu-toggle" class="menu-toggle" aria-label="Toggle navigation panel" aria-expanded="true">⋯</button><div class="crumb">Prime Auto <span> / </span><b id="crumb-page">Dashboard</b></div></div>' +
      '<div class="top-actions">' +
      (isAdmin ? '<a class="desk-btn" href="/app">Open Frappe Desk ↗</a>' : "") +
      '<button class="logout-btn" id="logout">Sign out</button></div>' +
      "</header>" +
      '<section class="content" id="content"></section>' +
      "</main></div>";

    document.querySelectorAll("[data-page]").forEach((b) => {
      b.onclick = () => navigate(b.dataset.page);
    });
    document.querySelector("#menu-toggle").onclick = () => {
      const shell = document.querySelector(".app-shell");
      const sidebar = document.querySelector("#sidebar");
      const toggle = document.querySelector("#menu-toggle");
      const mobile = window.matchMedia("(max-width:700px)").matches;
      if (mobile) {
        sidebar.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(sidebar.classList.contains("open")));
      } else {
        shell.classList.toggle("nav-collapsed");
        toggle.setAttribute("aria-expanded", String(!shell.classList.contains("nav-collapsed")));
      }
    };
    document.querySelector("#logout").onclick = async () => {
      const b = document.querySelector("#logout");
      b.disabled = true;
      try {
        await api("logout", {}, "POST");
        currentRoles = [];
        location.replace("/dealership-login");
      } catch (e) {
        b.disabled = false;
        toast("Could not sign out: " + e.message);
      }
    };
    await navigate("Dashboard");
  }

  async function navigate(page) {
    document.querySelectorAll("[data-page]").forEach((b) => b.classList.toggle("active", b.dataset.page === page));
    document.querySelector("#crumb-page").textContent = page;
    document.querySelector("#sidebar").classList.remove("open");
    document.querySelector("#content").classList.remove("wide-page");
    if (page === "Dashboard") return dashboard();
    if (page === "Reports") return reportsPage();
    const dt = dtMap[page];
    if (dt) return listPage(page, dt);
  }

  async function metadata(dt) {
    if (metadataCache[dt]) return metadataCache[dt];
    const r = await api("frappe.desk.form.load.getdoctype", { doctype: dt, with_parent: 0 });
    const docs = r.docs || r;
    const found = Array.isArray(docs) ? docs.find((d) => d.doctype === "DocType" || d.name === dt) : null;
    if (found) metadataCache[dt] = found;
    return found;
  }

  function pageHead(title, description, action = "") {
    return (
      '<div class="page-head"><div><p class="eyebrow">Prime Auto / Workspace</p><h1>' +
      esc(title) +
      "</h1><p>" +
      esc(description) +
      "</p></div>" +
      action +
      "</div>"
    );
  }

  async function dashboard() {
    const host = document.querySelector("#content");
    host.innerHTML =
      pageHead("Good day", "Your dealership activity at a glance.") +
      '<div class="stats" id="stats"><div class="stat"><div class="stat-label">Loading records…</div></div></div>' +
      '<div class="panel"><h2>Quick access</h2><div class="quick-links">' +
      menu
        .flatMap((x) => x[1])
        .filter((x) => x[2] && allowedByRole(x[2], currentRoles))
        .slice(0, 6)
        .map(
          (x) =>
            '<button class="quick-link" data-page="' +
            esc(x[0]) +
            '"><b>' +
            esc(x[0]) +
            "</b><small>Open your workspace →</small></button>"
        )
        .join("") +
      "</div></div>";
    host.querySelectorAll("[data-page]").forEach((b) => {
      b.onclick = () => navigate(b.dataset.page);
    });
    const items = [
      ["Leads", "Lead"],
      ["Open opportunities", "Opportunity"],
      ["Quotations", "Quotation"],
      ["Sales orders", "Sales Order"],
      ["Purchase orders", "Purchase Order"],
      ["Suppliers", "Supplier"],
    ];
    const values = await Promise.all(
      items.map(async ([label, doctype]) => {
        try {
          return [label, await api("frappe.client.get_count", { doctype })];
        } catch (_) {
          return [label, "—"];
        }
      })
    );
    const stats = host.querySelector("#stats");
    stats.innerHTML = values
      .map(
        ([label, value]) =>
          '<article class="stat"><div class="stat-label">' +
          esc(label) +
          '</div><div class="stat-value">' +
          esc(value) +
          "</div></article>"
      )
      .join("");
  }

  async function listPage(title, dt) {
    const host = document.querySelector("#content");
    const createLabel = dt === "Purchase Invoice" ? "Create New Purchase Invoice" : "＋ New " + dt;
    host.innerHTML =
      pageHead(title, "Records available to your account.", '<button class="button button-primary" id="new-record">' + esc(createLabel) + "</button>") +
      '<div class="panel"><div class="list-tools"><input id="list-search" placeholder="Search records"><button class="button" id="refresh-list">Refresh</button></div><div id="list-body" class="loading-line">Loading records…</div></div>';

    const meta = await metadata(dt).catch(() => null);
    const perms = meta?.permissions;
    const canCreate = !Array.isArray(perms) || perms.some((p) => p.create && currentRoles.includes(p.role));
    if (!canCreate) host.querySelector("#new-record")?.remove();

    let cols = (meta?.fields || [])
      .filter((f) => f.in_list_view && !f.hidden && f.fieldname && !layoutFieldTypes.has(f.fieldtype) && !["Table", "Table MultiSelect"].includes(f.fieldtype))
      .slice(0, 5)
      .map((f) => f.fieldname);
    if (!cols.length) cols = ["name", "owner", "modified"];
    if (!cols.includes("name")) cols.unshift("name");
    if (dt === "Quotation") {
      const statusIndex = cols.indexOf("status");
      if (statusIndex >= 0) {
        cols[statusIndex] = "workflow_state";
      } else if (!cols.includes("workflow_state")) {
        cols.push("workflow_state");
      }
    }
    if (
      ["Purchase Order", "Purchase Receipt", "Purchase Invoice", "Sales Invoice"].includes(dt) &&
      meta?.fields?.some((f) => f.fieldname === "status") &&
      !cols.includes("status")
    ) {
      cols.push("status");
    }

    let rows = [];
    async function load() {
      const body = host.querySelector("#list-body");
      body.innerHTML = '<div class="loading-line">Loading records…</div>';
      try {
        rows = await api("frappe.client.get_list", {
          doctype: dt,
          fields: [...new Set(cols)],
          limit_page_length: 100,
          order_by: "modified desc",
        });
        draw(rows);
      } catch (e) {
        body.innerHTML = '<div class="error-box">' + esc(e.message) + "</div>";
      }
    }

    function draw(data) {
      const q = host.querySelector("#list-search").value.toLowerCase();
      const filtered = data.filter((r) => Object.values(r).some((v) => String(v ?? "").toLowerCase().includes(q)));
      host.querySelector("#list-body").innerHTML = filtered.length
        ? '<div class="table-wrap"><table class="data-table"><thead><tr>' +
          cols
            .map((c) =>
              "<th>" +
              esc(
                dt === "Quotation" && c === "workflow_state"
                  ? "Status"
                  : (meta?.fields || []).find((f) => f.fieldname === c)?.label || c.replaceAll("_", " ")
              ) +
              "</th>"
            )
            .join("") +
          "<th></th></tr></thead><tbody>" +
          filtered
            .map(
              (r) =>
                "<tr>" +
                cols
                  .map((c) => {
                    const cell = r[c] === "" || r[c] == null ? "—" : r[c];
                    return "<td>" + esc(cell) + "</td>";
                  })
                  .join("") +
                '<td><button class="link-button" data-open="' +
                esc(r.name) +
                '">Open</button></td></tr>'
            )
            .join("") +
          "</tbody></table></div>"
        : '<div class="empty">No records found.</div>';
      host.querySelectorAll("[data-open]").forEach((b) => {
        b.onclick = () => detail(dt, b.dataset.open).catch((e) => toast(e.message));
      });
    }

    const newBtn = host.querySelector("#new-record");
    if (newBtn) newBtn.onclick = () => recordForm(dt).catch((e) => toast(e.message));
    host.querySelector("#refresh-list").onclick = load;
    host.querySelector("#list-search").oninput = () => draw(rows);
    await load();
  }

  function fieldDefault(f) {
    if (["__user", "_user"].includes(f.default) || (!f.default && ["lead_owner", "owner", "opportunity_owner"].includes(f.fieldname))) {
      return currentUser;
    }
    if (f.fieldname === "currency" && f.fieldtype === "Link") return "INR";
    if (["uom", "stock_uom", "purchase_uom", "sales_uom"].includes(f.fieldname)) return "Nos";
    if (["conversion_rate", "plc_conversion_rate"].includes(f.fieldname)) return 1;
    if (f.default === "Today") return todayIso();
    if (f.default === "Now") {
      if (f.fieldtype === "Time") return localTimeIso();
      return localDateTimeIso();
    }
    return f.fieldtype === "Check" ? 0 : (f.default ?? "");
  }

  function coerceFieldValue(f, raw) {
    if (f.fieldtype === "Check") {
      if (typeof raw === "boolean") return raw ? 1 : 0;
      return [true, 1, "1"].includes(raw) ? 1 : 0;
    }
    if (raw === "" || raw === null || raw === undefined) return undefined;
    if (f.fieldtype === "Int") {
      const n = parseInt(raw, 10);
      return Number.isFinite(n) ? n : 0;
    }
    if (["Float", "Currency", "Percent"].includes(f.fieldtype)) {
      const n = Number(raw);
      return Number.isFinite(n) ? n : 0;
    }
    return raw;
  }

  function coerceDocNumbers(fields, obj) {
    if (!obj || typeof obj !== "object") return obj;
    (fields || []).forEach((f) => {
      if (!f.fieldname || !(f.fieldname in obj)) return;
      const v = obj[f.fieldname];
      if (f.fieldtype === "Check") {
        obj[f.fieldname] = [true, 1, "1"].includes(v) ? 1 : 0;
      } else if (numericFieldTypes.has(f.fieldtype) && v !== null && v !== undefined && v !== "") {
        const coerced = coerceFieldValue(f, v);
        if (coerced !== undefined) obj[f.fieldname] = coerced;
      }
    });
    return obj;
  }

  function fieldControl(f, value = null) {
    const id = "f-" + f.fieldname + "-" + (++fieldUid);
    const req = f.reqd ? " required" : "";
    const ro = f.read_only ? " disabled" : "";
    let val = value ?? fieldDefault(f);
    if (["conversion_rate", "plc_conversion_rate"].includes(f.fieldname) && !(Number(val) > 0)) {
      val = 1;
    }
    if (layoutFieldTypes.has(f.fieldtype)) return "";
    if (f.fieldtype === "Check") {
      return (
        '<label class="check-field"><input id="' +
        id +
        '" data-field="' +
        esc(f.fieldname) +
        '" type="checkbox" ' +
        ([true, 1, "1"].includes(val) ? "checked" : "") +
        ro +
        "> " +
        esc(f.label) +
        "</label>"
      );
    }
    if (f.fieldtype === "Select") {
      return (
        '<label class="field"><span>' +
        esc(f.label) +
        (f.reqd ? " *" : "") +
        '</span><select id="' +
        id +
        '" data-field="' +
        esc(f.fieldname) +
        '"' +
        req +
        ro +
        '><option value="">Select…</option>' +
        String(f.options || "")
          .split("\n")
          .filter(Boolean)
          .map((x) => '<option value="' + esc(x) + '" ' + (x === val ? "selected" : "") + ">" + esc(x) + "</option>")
          .join("") +
        "</select></label>"
      );
    }
    if (["Text", "Small Text", "Long Text", "Text Editor"].includes(f.fieldtype)) {
      return (
        '<label class="field wide"><span>' +
        esc(f.label) +
        (f.reqd ? " *" : "") +
        '</span><textarea id="' +
        id +
        '" data-field="' +
        esc(f.fieldname) +
        '"' +
        req +
        ro +
        ">" +
        esc(val) +
        "</textarea></label>"
      );
    }
    const type = numericFieldTypes.has(f.fieldtype)
      ? "number"
      : f.fieldtype === "Date"
      ? "date"
      : f.fieldtype === "Datetime"
      ? "datetime-local"
      : "text";
    const step =
      f.fieldtype === "Int"
        ? ' step="1"'
        : ["Float", "Currency", "Percent"].includes(f.fieldtype)
        ? ' step="any"'
        : "";
    const isLink = ["Link", "Dynamic Link"].includes(f.fieldtype);
    const listId = "l-" + id;
    const listAttr = isLink ? ' list="' + listId + '"' : "";
    return (
      '<label class="field"><span>' +
      esc(f.label) +
      (f.reqd ? " *" : "") +
      '</span><input id="' +
      id +
      '" data-field="' +
      esc(f.fieldname) +
      '" type="' +
      type +
      '"' +
      step +
      ' value="' +
      esc(val) +
      '"' +
      listAttr +
      req +
      ro +
      ">" +
      (isLink ? '<datalist id="' + listId + '"></datalist>' : "") +
      "</label>"
    );
  }

  function childVisibleFields(fields, parentDt) {
    const pricing = pricedItemParents.has(parentDt);
    const visible = fields.filter(
      (f) =>
        f.in_list_view &&
        (pricing || (!["Currency"].includes(f.fieldtype) && !/(^|_)(rate|amount|price|discount|tax)(_|$)/i.test(f.fieldname)))
    );
    const priority =
      parentDt === "Material Request"
        ? ["item_code", "schedule_date", "qty", "warehouse", "uom", "stock_uom"]
        : pricing
        ? ["item_code", "item_name", "qty", "uom", "rate", "amount"]
        : ["item_code", "item_name", "qty", "uom", "schedule_date", "warehouse"];
    const primary = priority
      .map((n) => fields.find((f) => f.fieldname === n))
      .filter(
        (f) =>
          f &&
          (pricing || (!["Currency"].includes(f.fieldtype) && !/(^|_)(rate|amount|price|discount|tax)(_|$)/i.test(f.fieldname)))
      );
    const cols = [...new Map([...primary, ...visible].map((f) => [f.fieldname, f])).values()];
    if (cols.length) return cols;
    return fields.filter((f) => !layoutFieldTypes.has(f.fieldtype)).slice(0, 6);
  }

  function childMarkup(field, childMeta, rows = [], parentDt) {
    const fields = (childMeta?.fields || []).filter((f) => f.fieldname && !f.hidden && !layoutFieldTypes.has(f.fieldtype));
    const shown = childVisibleFields(fields, parentDt);
    return (
      '<section class="panel child-panel">' +
      '<header class="child-head"><div><h2>' +
      esc(field.label) +
      '</h2><small>Items and supporting details</small></div>' +
      '<button type="button" class="button" data-add-row="' +
      esc(field.fieldname) +
      '">＋ Add row</button></header>' +
      '<div class="child-host" data-child="' +
      esc(field.fieldname) +
      '"><table class="child-table"><thead><tr>' +
      shown.map((f) => "<th>" + esc(f.label) + "</th>").join("") +
      "<th></th></tr></thead><tbody>" +
      rows
        .map(
          (row, i) =>
            "<tr>" +
            shown.map((f) => "<td>" + fieldControl(f, row[f.fieldname] ?? null) + "</td>").join("") +
            '<td><button type="button" class="link-button" data-remove-row="' +
            i +
            '">Remove</button></td></tr>'
        )
        .join("") +
      "</tbody></table></div></section>"
    );
  }

  function getParentScalarEl(host, fieldname) {
    const panels = host.querySelectorAll(".form-panel");
    for (const panel of panels) {
      const el = panel.querySelector('[data-field="' + fieldname + '"]');
      if (el) return el;
    }
    return null;
  }

  function getParentScalarValues(host, parentFields) {
    const out = {};
    (parentFields || []).forEach((f) => {
      if (f.fieldtype === "Table" || !f.fieldname) return;
      const el = getParentScalarEl(host, f.fieldname);
      if (!el) return;
      const raw = el.type === "checkbox" ? el.checked : el.value;
      const coerced = coerceFieldValue(f, raw);
      if (coerced !== undefined) out[f.fieldname] = coerced;
    });
    return out;
  }

  function bindPersonFullName(host, fields) {
    const byName = Object.fromEntries(fields.map((f) => [f.fieldname, f]));
    const first = getParentScalarEl(host, "first_name");
    const middle = getParentScalarEl(host, "middle_name");
    const last = getParentScalarEl(host, "last_name");
    const full = getParentScalarEl(host, "full_name");
    if (!first || !last || !full || !byName.full_name) return;
    const compose = () => {
      full.value = [first.value, middle?.value, last.value].map((v) => v.trim()).filter(Boolean).join(" ");
    };
    [first, middle, last].filter(Boolean).forEach((el) => el.addEventListener("input", compose));
    compose();
  }

  function bindLinks(root, fields, fallbackScope = null) {
    root.querySelectorAll("input[list]").forEach((input) => {
      if (input.dataset.linkBound === "1") return;
      const f = fields.find((x) => x.fieldname === input.dataset.field && ["Link", "Dynamic Link"].includes(x.fieldtype));
      if (!f) return;
      input.dataset.linkBound = "1";
      let timer;
      const search = () => {
        clearTimeout(timer);
        timer = setTimeout(async () => {
          const scope = input.closest("tr") || root;
          const linkDoctype =
            f.fieldtype === "Dynamic Link"
              ? scope.querySelector('[data-field="' + f.options + '"]')?.value ||
                (fallbackScope ? getParentScalarEl(fallbackScope, f.options)?.value : undefined)
              : f.options;
          if (!linkDoctype) return;
          const dl = document.getElementById(input.getAttribute("list"));
          if (!dl) return;
          try {
            const data = await api("frappe.desk.search.search_link", {
              doctype: linkDoctype,
              txt: input.value || "",
              page_length: 20,
            });
            const rows = Array.isArray(data) ? data : data.results || [];
            dl.innerHTML = rows.map((r) => '<option value="' + esc(r.value || r.name || r.label) + '">').join("");
          } catch (_) {
            try {
              const rows = await api("frappe.client.get_list", {
                doctype: linkDoctype,
                fields: ["name"],
                filters: input.value ? [[linkDoctype, "name", "like", "%" + input.value + "%"]] : [],
                limit_page_length: 20,
              });
              dl.innerHTML = rows.map((r) => '<option value="' + esc(r.name) + '">').join("");
            } catch (__) {}
          }
        }, 180);
      };
      input.addEventListener("focus", search);
      input.addEventListener("input", search);
    });
  }

  async function getPriceListDefault(dt) {
    const selling = sellingDoctypes.has(dt);
    const doctype = selling ? "Selling Settings" : "Buying Settings";
    const field = selling ? "selling_price_list" : "buying_price_list";
    const key = doctype + "." + field;
    if (!(key in priceListDefaultCache)) {
      try {
        priceListDefaultCache[key] = (await api("frappe.client.get_single_value", { doctype, field })) || "";
      } catch (_) {
        priceListDefaultCache[key] = "";
      }
    }
    return priceListDefaultCache[key];
  }

  async function getDefaultCompany() {
    if (defaultCompanyCache !== null) return defaultCompanyCache;
    try {
      const companies = await api("frappe.client.get_list", { doctype: "Company", fields: ["name"], limit_page_length: 1 });
      defaultCompanyCache = companies?.[0]?.name || "";
    } catch (_) {
      defaultCompanyCache = "";
    }
    return defaultCompanyCache;
  }

  function updateRowAmount(row) {
    const qtyEl = row.querySelector('[data-field="qty"]');
    const rateEl = row.querySelector('[data-field="rate"]');
    const discEl = row.querySelector('[data-field="discount_percentage"]');
    const amountEl = row.querySelector('[data-field="amount"]');
    if (!amountEl || !rateEl) return;
    const qty = Number(qtyEl?.value || 0);
    const rate = Number(rateEl.value || 0);
    const disc = Number(discEl?.value || 0);
    const effectiveRate = disc > 0 && disc <= 100 ? rate * (1 - disc / 100) : rate;
    if (Number.isFinite(qty) && Number.isFinite(effectiveRate)) {
      amountEl.value = (qty * effectiveRate).toFixed(2);
    }
  }

  function hasItemPriceAdjustment(item) {
    return (
      Boolean(item.pricing_rules) ||
      ["discount_percentage", "discount_amount", "margin_rate_or_amount"].some(
        (fieldname) => Number(item[fieldname] || 0) !== 0
      )
    );
  }

  async function loadItem(input, dt, host, parentFields) {
    const row = input.closest("tr");
    const itemCode = input.value.trim();
    if (!row || !itemCode) return;

    const currentQtyEl = row.querySelector('[data-field="qty"]');
    const parsedQty = Number(currentQtyEl?.value);
    const qtyVal = Number.isFinite(parsedQty) && parsedQty > 0 ? parsedQty : 1;

    const scalarVals = getParentScalarValues(host, parentFields);
    const itemParentValues = { ...scalarVals };
    // Keep the quotation-level amount discount out of the item pricing request.
    delete itemParentValues.discount_amount;
    const parentDoc = { doctype: dt, ...itemParentValues };
    const args = { doctype: dt, item_code: itemCode, qty: qtyVal, ...itemParentValues };

    if (!(Number(args.conversion_rate) > 0)) {
      args.conversion_rate = 1;
      parentDoc.conversion_rate = 1;
    }
    if (!(Number(args.plc_conversion_rate) > 0)) {
      args.plc_conversion_rate = 1;
      parentDoc.plc_conversion_rate = 1;
    }
    if (!args.customer && args.quotation_to === "Customer" && args.party_name) {
      args.customer = args.party_name;
    }
    if (!args.price_list) {
      const pl = sellingDoctypes.has(dt) ? args.selling_price_list : args.buying_price_list;
      if (pl) args.price_list = pl;
    }

    let result = {};
    let itemInfo = {};
    try {
      itemInfo =
        (await api("frappe.client.get_value", {
          doctype: "Item",
          filters: { name: itemCode },
          fieldname: ["item_name", "stock_uom"],
        })) || {};
    } catch (_) {}

    try {
      result =
        (await api("erpnext.stock.get_item_details.get_item_details", {
          args: JSON.stringify(args),
          doc: JSON.stringify(parentDoc),
        })) || {};
    } catch (e) {
      toast("ERPNext could not load full item pricing: " + e.message);
    }

    result.item_name = result.item_name || itemInfo.item_name;
    result.uom = result.uom || result.stock_uom || itemInfo.stock_uom || "Nos";
    result.stock_uom = result.stock_uom || itemInfo.stock_uom || result.uom;
    if (!(Number(result.conversion_factor) > 0)) result.conversion_factor = 1;
    result.qty = qtyVal;

    if (
      Number(result.price_list_rate) > 0 &&
      (!(Number(result.rate) > 0) || !hasItemPriceAdjustment(result))
    ) {
      result.rate = Number(result.price_list_rate);
    }

    if (!Number(result.rate) && (sellingDoctypes.has(dt) || buyingDoctypes.has(dt))) {
      const selling = sellingDoctypes.has(dt);
      const priceList = args[selling ? "selling_price_list" : "buying_price_list"] || args.price_list;
      if (priceList) {
        try {
          const price = await api("frappe.client.get_value", {
            doctype: "Item Price",
            filters: { item_code: itemCode, price_list: priceList },
            fieldname: "price_list_rate",
          });
          if (price?.price_list_rate != null) {
            result.rate = Number(price.price_list_rate);
            result.price_list_rate = Number(price.price_list_rate);
          }
        } catch (_) {}
      }
    }

    const fallbackDate = parentDoc.schedule_date || parentDoc.delivery_date || parentDoc.transaction_date || todayIso();
    if (!result.schedule_date && row.querySelector('[data-field="schedule_date"]')) {
      result.schedule_date = fallbackDate;
    }
    if (!result.delivery_date && row.querySelector('[data-field="delivery_date"]')) {
      result.delivery_date = parentDoc.delivery_date || fallbackDate;
    }

    row._rowData = { ...(row._rowData || {}), ...result, item_code: itemCode };

    Object.entries(result).forEach(([key, val]) => {
      const el = row.querySelector('[data-field="' + key + '"]');
      if (!el || key === "item_code" || val == null) return;
      if (el.type === "checkbox") el.checked = [true, 1, "1"].includes(val);
      else el.value = val;
    });

    if (currentQtyEl && !(Number(currentQtyEl.value) > 0)) currentQtyEl.value = String(qtyVal);
    const uom = row.querySelector('[data-field="uom"]');
    if (uom && !uom.value) uom.value = result.uom || "Nos";
    updateRowAmount(row);
  }

  function bindChildRow(tr, cm, dt, host, parentFields, initialRowData = null) {
    if (initialRowData) {
      tr._rowData = { ...initialRowData };
      if (
        Number(tr._rowData.price_list_rate) > 0 &&
        (!(Number(tr._rowData.rate) > 0) || !hasItemPriceAdjustment(tr._rowData))
      ) {
        tr._rowData.rate = Number(tr._rowData.price_list_rate);
        const rateInput = tr.querySelector('[data-field="rate"]');
        if (rateInput) rateInput.value = String(tr._rowData.rate);
        updateRowAmount(tr);
      }
    }
    const removeBtn = tr.querySelector("[data-remove-row]");
    if (removeBtn) {
      removeBtn.onclick = () => tr.remove();
    }

    const itemInput = tr.querySelector('[data-field="item_code"]');
    if (itemInput) {
      if (initialRowData && itemInput.value.trim()) {
        itemInput._lastLookedUp = itemInput.value.trim();
      }
      const runLookup = () => {
        const value = itemInput.value.trim();
        if (!value) return;
        if (itemInput._lastLookedUp === value && itemInput._lookup) return itemInput._lookup;
        itemInput._lastLookedUp = value;
        itemInput._lookup = loadItem(itemInput, dt, host, parentFields);
        return itemInput._lookup;
      };
      itemInput._runLookup = runLookup;
      itemInput.onchange = runLookup;
      itemInput.onkeydown = (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          runLookup();
        }
      };
      let timer;
      itemInput.oninput = () => {
        clearTimeout(timer);
        timer = setTimeout(async () => {
          const value = itemInput.value.trim();
          if (!value || value === itemInput._lastLookedUp) return;
          try {
            const exact = await api("frappe.client.get_value", {
              doctype: "Item",
              filters: { name: value },
              fieldname: "name",
            });
            if (exact?.name && itemInput.value.trim() === exact.name) runLookup();
          } catch (_) {}
        }, 350);
      };
    }

    ["qty", "rate", "discount_percentage"].forEach((fname) => {
      const el = tr.querySelector('[data-field="' + fname + '"]');
      if (el) {
        el.addEventListener("input", () => updateRowAmount(tr));
        el.addEventListener("change", () => updateRowAmount(tr));
      }
    });

    bindLinks(tr, cm.fields, host);
  }

  function refreshPricedRows(host, dt) {
    if (!sellingDoctypes.has(dt) && !buyingDoctypes.has(dt)) return;
    host.querySelectorAll(".child-host tbody tr").forEach((row) => {
      const itemInput = row.querySelector('[data-field="item_code"]');
      if (!itemInput?.value.trim() || typeof itemInput._runLookup !== "function") return;
      itemInput._lastLookedUp = "";
      itemInput._runLookup();
    });
  }

  function bindPartyAutoFill(host, dt, fields) {
    const partyFieldName = fields.some((f) => f.fieldname === "customer")
      ? "customer"
      : fields.some((f) => f.fieldname === "supplier")
      ? "supplier"
      : fields.some((f) => f.fieldname === "party_name")
      ? "party_name"
      : null;
    if (!partyFieldName) return;
    if (!sellingDoctypes.has(dt) && !buyingDoctypes.has(dt)) return;

    const partyInput = getParentScalarEl(host, partyFieldName);
    if (!partyInput) return;

    const fetchPartyDetails = async () => {
      const party = partyInput.value.trim();
      if (!party) return;
      const partyType =
        partyFieldName === "customer"
          ? "Customer"
          : partyFieldName === "supplier"
          ? "Supplier"
          : getParentScalarEl(host, "quotation_to")?.value ||
            getParentScalarEl(host, "opportunity_from")?.value ||
            "";
      if (!["Customer", "Supplier"].includes(partyType)) return;
      const company = getParentScalarEl(host, "company")?.value || (await getDefaultCompany());
      if (!company) return;
      try {
        const details = await api("erpnext.accounts.party.get_party_details", {
          party,
          party_type: partyType,
          company,
          doctype: dt,
        });
        if (!details || typeof details !== "object") return;
        const syncFields = [
          "customer_name",
          "supplier_name",
          "selling_price_list",
          "buying_price_list",
          "price_list_currency",
          "currency",
          "debit_to",
          "credit_to",
          "customer_group",
          "supplier_group",
          "payment_terms_template",
          "taxes_and_charges",
        ];
        let priceListChanged = false;
        syncFields.forEach((fname) => {
          const val = details[fname];
          if (val === undefined || val === null || val === "") return;
          const el = getParentScalarEl(host, fname);
          if (el) {
            if (
              ["selling_price_list", "buying_price_list"].includes(fname) &&
              el.value !== String(val)
            ) {
              priceListChanged = true;
            }
            el.value = val;
          }
        });
        if (priceListChanged) refreshPricedRows(host, dt);
      } catch (_) {}
    };

    partyInput.addEventListener("change", fetchPartyDetails);
  }

  async function renderRecordForm(dt, doc = null, mappedNew = false) {
    const editing = !!doc && !mappedNew;
    const m = await metadata(dt);
    if (!m) throw new Error("DocType form metadata is unavailable.");
    const fields = m.fields || [];
    const tables = fields.filter((f) => f.fieldtype === "Table" && !f.hidden);
    const scalar = fields.filter((f) => f.fieldtype !== "Table" && !f.hidden && f.fieldname !== "workflow_state");

    const groups = [];
    let group = { title: "Details", fields: [] };
    scalar.forEach((f) => {
      if (f.fieldtype === "Section Break") {
        if (group.fields.length) groups.push(group);
        group = { title: f.label || "Details", fields: [] };
      } else if (f.fieldtype !== "Column Break") {
        group.fields.push(f);
      }
    });
    if (group.fields.length) groups.push(group);

    const children = {};
    for (const f of tables) {
      try {
        children[f.fieldname] = await metadata(f.options);
      } catch (_) {
        children[f.fieldname] = null;
      }
    }

    const host = document.querySelector("#content");
    host.classList.add("wide-page");
    host.innerHTML =
      pageHead((editing ? "Edit " : "New ") + dt, "Complete the fields configured in ERPNext.") +
      '<form id="record-form"><div class="form-layout"><main>' +
      groups
        .map(
          (g) =>
            '<section class="panel form-panel"><h2>' +
            esc(g.title) +
            '</h2><div class="form-grid">' +
            g.fields.map((f) => fieldControl(f, doc ? doc[f.fieldname] : null)).join("") +
            "</div></section>"
        )
        .join("") +
      tables.map((f) => childMarkup(f, children[f.fieldname], doc?.[f.fieldname] || [], dt)).join("") +
      '</main><aside class="panel form-note"><h2>ERPNext validation</h2><p>Access rules, defaults, pricing, and document validation are checked by ERPNext when you save.</p></aside></div>' +
      '<div class="form-actions"><button type="button" class="button" id="cancel-form">Cancel</button>' +
      '<button class="button button-primary" type="submit" id="save-form">' +
      (editing ? "Save changes" : "Create " + esc(dt)) +
      '</button></div><div id="form-error"></div></form>';

    host.querySelector("#cancel-form").onclick = () =>
      navigate(Object.keys(dtMap).find((k) => dtMap[k] === dt) || "Dashboard");
    bindPersonFullName(host, fields);

    if (!editing) {
      for (const [field, defaultValue] of [
        ["selling_price_list", sellingDoctypes.has(dt) ? await getPriceListDefault(dt) : ""],
        ["buying_price_list", buyingDoctypes.has(dt) ? await getPriceListDefault(dt) : ""],
      ]) {
        const input = getParentScalarEl(host, field);
        if (input && !input.value && defaultValue) input.value = defaultValue;
      }
    }

    for (const f of tables) {
      const wrap = host.querySelector('[data-child="' + f.fieldname + '"]');
      const cm = children[f.fieldname];
      const tbody = wrap?.querySelector("tbody");
      if (!cm || !tbody) continue;
      const existingRows = doc?.[f.fieldname] || [];
      Array.from(tbody.rows).forEach((tr, idx) => {
        bindChildRow(tr, cm, dt, host, fields, existingRows[idx] || null);
      });
      const addBtn = host.querySelector('[data-add-row="' + f.fieldname + '"]');
      if (addBtn) {
        addBtn.onclick = () => {
          const all = cm.fields.filter((x) => x.fieldname && !x.hidden && !layoutFieldTypes.has(x.fieldtype));
          const shown = childVisibleFields(all, dt);
          tbody.insertAdjacentHTML(
            "beforeend",
            "<tr>" +
              shown.map((x) => "<td>" + fieldControl(x, null) + "</td>").join("") +
              '<td><button type="button" class="link-button" data-remove-row="new">Remove</button></td></tr>'
          );
          const newTr = tbody.lastElementChild;
          if (newTr) bindChildRow(newTr, cm, dt, host, fields, null);
        };
      }
    }

    host.querySelectorAll(".form-panel").forEach((panel) => bindLinks(panel, fields, host));
    const priceListField = sellingDoctypes.has(dt)
      ? "selling_price_list"
      : buyingDoctypes.has(dt)
      ? "buying_price_list"
      : null;
    const priceListInput = priceListField && getParentScalarEl(host, priceListField);
    if (priceListInput) {
      priceListInput.addEventListener("change", () => refreshPricedRows(host, dt));
    }
    bindPartyAutoFill(host, dt, fields);

    host.querySelector("#record-form").onsubmit = async (e) => {
      e.preventDefault();
      const btn = host.querySelector("#save-form");
      const err = host.querySelector("#form-error");
      btn.disabled = true;
      btn.textContent = "Saving…";
      err.innerHTML = "";
      try {
        const pendingLookups = [];
        host.querySelectorAll('[data-field="item_code"]').forEach((el) => {
          const val = el.value.trim();
          if (val && el._lastLookedUp !== val && typeof el._runLookup === "function") {
            const p = el._runLookup();
            if (p) pendingLookups.push(p);
          } else if (el._lookup) {
            pendingLookups.push(el._lookup);
          }
        });
        if (pendingLookups.length) await Promise.all(pendingLookups);

        const payload = { doctype: dt };
        fields.forEach((f) => {
          if (f.fieldtype === "Table" || !f.fieldname) return;
          const el = getParentScalarEl(host, f.fieldname);
          if (f.read_only) {
            if (f.fieldname === "full_name" && el?.value) {
              payload[f.fieldname] = el.value;
            } else if (mappedNew && doc?.[f.fieldname] != null) {
              payload[f.fieldname] = doc[f.fieldname];
            }
            return;
          }
          if (!el) {
            if (mappedNew && doc?.[f.fieldname] != null && f.fieldname !== "name") {
              payload[f.fieldname] = doc[f.fieldname];
            }
            return;
          }
          if (el.type === "checkbox") {
            payload[f.fieldname] = el.checked ? 1 : 0;
            return;
          }
          if (el.value === "") {
            if (editing) {
              payload[f.fieldname] = numericFieldTypes.has(f.fieldtype) ? 0 : null;
            }
            return;
          }
          const coerced = coerceFieldValue(f, el.value);
          if (coerced !== undefined) payload[f.fieldname] = coerced;
        });

        coerceDocNumbers(fields, payload);

        for (const f of tables) {
          const body = host.querySelector('[data-child="' + f.fieldname + '"] tbody');
          const cm = children[f.fieldname];
          const childFields = cm?.fields || [];
          const rows = [];
          Array.from(body?.rows || []).forEach((tr) => {
            const base = tr._rowData ? { ...tr._rowData } : {};
            const domRow = {};
            let hasDomValue = false;
            childFields.forEach((cf) => {
              const el = tr.querySelector('[data-field="' + cf.fieldname + '"]');
              if (!el) return;
              if (el.type === "checkbox") {
                domRow[cf.fieldname] = el.checked ? 1 : 0;
                if (el.checked) hasDomValue = true;
                return;
              }
              if (el.value === "") {
                if (editing && base[cf.fieldname] != null) {
                  domRow[cf.fieldname] = numericFieldTypes.has(cf.fieldtype) ? 0 : null;
                }
                return;
              }
              const coerced = coerceFieldValue(cf, el.value);
              if (coerced !== undefined) {
                domRow[cf.fieldname] = coerced;
                hasDomValue = true;
              }
            });
            if (!hasDomValue && !base.name) return;
            const merged = coerceDocNumbers(childFields, { ...base, ...domRow, doctype: f.options });
            if (f.options === "Purchase Receipt Item" && "qty" in merged) {
              merged.received_qty = Number(merged.qty || 0) + Number(merged.rejected_qty || 0);
            }
            rows.push(merged);
          });
          payload[f.fieldname] = rows;
        }

        if (editing) {
          const mergedDoc = coerceDocNumbers(fields, { ...doc, ...payload, name: doc.name });
          await api("frappe.client.save", { doc: JSON.stringify(mergedDoc) });
        } else {
          const inserted = await api("frappe.client.insert", { doc: JSON.stringify(payload) });
          if (mappedNew && ["Purchase Receipt", "Purchase Invoice", "Payment Entry"].includes(dt) && inserted?.name) {
            try {
              await detail(dt, inserted.name);
              const submitMessage =
                dt === "Payment Entry"
                  ? "Payment Entry saved as a draft. Submit it to update the invoice status."
                  : dt + " saved. Submit it to update the purchase order status.";
              toast(submitMessage);
            } catch (error) {
              toast(dt + " saved, but its details could not be loaded: " + error.message);
            }
            return;
          }
        }
        toast(dt + " saved.");
        await navigate(Object.keys(dtMap).find((k) => dtMap[k] === dt) || "Dashboard");
      } catch (ex) {
        err.innerHTML = '<div class="error-box">' + esc(ex.message) + "</div>";
        btn.disabled = false;
        btn.textContent = editing ? "Save changes" : "Create " + dt;
      }
    };
  }

  async function recordForm(dt, doc = null, mappedNew = false) {
    if (!doc) {
      try {
        doc = await api("auto_dealership.api.get_new_doc_defaults", { doctype: dt });
      } catch (_) {
        doc = { doctype: dt };
        toast("Some defaults could not be loaded. ERPNext will validate permissions and required fields when you save.");
      }
      mappedNew = true;
    } else if (mappedNew) {
      try {
        const defaults = await api("auto_dealership.api.get_new_doc_defaults", { doctype: dt });
        Object.entries(defaults || {}).forEach(([key, value]) => {
          if ((doc[key] === undefined || doc[key] === null || doc[key] === "") && value !== undefined && value !== null && value !== "") {
            doc[key] = value;
          }
        });
      } catch (_) {
        toast("Some defaults could not be loaded. ERPNext will validate permissions and required fields when you save.");
      }
    }
    return renderRecordForm(dt, doc, mappedNew);
  }

  async function baseDetail(dt, name) {
    const host = document.querySelector("#content");
    const doc = await api("frappe.client.get", { doctype: dt, name });
    let transitions = [];
    try {
      transitions = await api("frappe.model.workflow.get_transitions", { doc: JSON.stringify(doc) });
    } catch (_) {}
    const m = await metadata(dt).catch(() => null);
    const allFields = m?.fields || [];
    const fields = allFields.filter(
      (f) => f.fieldname && !f.hidden && !layoutFieldTypes.has(f.fieldtype) && f.fieldtype !== "Table"
    );
    const tables = allFields.filter((f) => f.fieldtype === "Table" && !f.hidden);
    const childMetas = await Promise.all(tables.map((f) => metadata(f.options).catch(() => null)));
    const childHtml = tables
      .map((f, i) => {
        const rows = doc[f.fieldname] || [];
        const cols = (childMetas[i]?.fields || []).filter(
          (c) => c.fieldname && !c.hidden && !layoutFieldTypes.has(c.fieldtype) && c.fieldtype !== "Table"
        );
        return rows.length
          ? '<div class="panel child-panel"><h2>' +
              esc(f.label) +
              '</h2><div class="table-wrap"><table class="data-table"><thead><tr>' +
              cols.map((c) => "<th>" + esc(c.label || c.fieldname) + "</th>").join("") +
              "</tr></thead><tbody>" +
              rows
                .map(
                  (row) =>
                    "<tr>" +
                    cols
                      .map(
                        (c) =>
                          "<td>" +
                          esc(
                            c.fieldtype === "Check"
                              ? [true, 1, "1"].includes(row[c.fieldname])
                                ? "Yes"
                                : "No"
                              : (row[c.fieldname] ?? "—")
                          ) +
                          "</td>"
                      )
                      .join("") +
                    "</tr>"
                )
                .join("") +
              "</tbody></table></div></div>"
          : "";
      })
      .join("");

    const canEdit = doc.docstatus === 0;
    host.innerHTML =
      '<div class="detail-toolbar"><button class="button" id="back-list">← Back</button>' +
      (canEdit ? '<button class="button" id="edit-doc">Edit</button>' : "") +
      "</div>" +
      pageHead(dt + " · " + (doc.name || name), doc.owner || "") +
      '<div class="status-row"><span class="status">Document: ' +
      esc(["Draft", "Submitted", "Cancelled"][doc.docstatus] || "Draft") +
      "</span>" +
      (dt === "Quotation"
        ? '<span class="status workflow">Status: ' + esc(doc.workflow_state || doc.status || "—") + "</span>"
        : (doc.workflow_state ? '<span class="status workflow">Workflow: ' + esc(doc.workflow_state) + "</span>" : "") +
          (doc.status ? '<span class="status">' + esc(doc.status) + "</span>" : "")) +
      "</div>" +
      '<div class="panel"><h2>Record details</h2><div class="detail-grid">' +
      fields
        .map(
          (f) =>
            '<div class="detail-item"><small>' +
            esc(f.label || f.fieldname) +
            "</small><b>" +
            esc(
              f.fieldtype === "Check"
                ? [true, 1, "1"].includes(doc[f.fieldname])
                  ? "Yes"
                  : "No"
                : (doc[f.fieldname] ?? "—")
            ) +
            "</b></div>"
        )
        .join("") +
      "</div></div>" +
      childHtml +
      (transitions.length
        ? '<div class="panel"><h2>Available workflow actions</h2>' +
          transitions
            .map((t) => '<button class="button workflow-button" data-action="' + esc(t.action) + '">' + esc(t.action) + "</button>")
            .join(" ") +
          "</div>"
        : "");

    host.querySelector("#back-list").onclick = () =>
      navigate(Object.keys(dtMap).find((k) => dtMap[k] === dt) || "Dashboard");
    const editBtn = host.querySelector("#edit-doc");
    if (editBtn) editBtn.onclick = () => recordForm(dt, doc);

    const docActions = host.querySelector(".detail-toolbar");
    const hasWorkflow = Boolean(doc.workflow_state) || transitions.length > 0;
    if (m?.is_submittable && doc.docstatus === 0 && !hasWorkflow) {
      const b = document.createElement("button");
      b.className = "button button-primary";
      b.textContent = "Submit";
      b.onclick = () => standardAction(b, "frappe.client.submit", "Document submitted.");
      docActions.append(b);
    }
    if (m?.is_submittable && doc.docstatus === 1) {
      const b = document.createElement("button");
      b.className = "button";
      b.textContent = "Cancel document";
      b.onclick = () => standardAction(b, "frappe.client.cancel", "Document cancelled.");
      docActions.append(b);
    }

    async function standardAction(btn, method, message) {
      btn.disabled = true;
      try {
        const latest = await api("frappe.client.get", { doctype: dt, name });
        await api(method, { doc: JSON.stringify(latest) });
        if (dt === "Payment Entry" && method === "frappe.client.submit") {
          const invoices = [
            ...new Set(
              (latest.references || [])
                .filter((reference) => reference.reference_doctype === "Sales Invoice" && reference.reference_name)
                .map((reference) => reference.reference_name)
            ),
          ];
          if (invoices.length === 1) {
            toast("Payment submitted. Refreshing the sales invoice status.");
            await detail("Sales Invoice", invoices[0]);
            return;
          }
        }
        toast(message);
        await detail(dt, name);
      } catch (e) {
        btn.disabled = false;
        toast(e.message);
      }
    }

    host.querySelectorAll("[data-action]").forEach((b) => {
      b.onclick = async () => {
        b.disabled = true;
        try {
          await api("frappe.model.workflow.apply_workflow", { doc: JSON.stringify(doc), action: b.dataset.action });
          toast("Workflow action completed.");
          await detail(dt, name);
        } catch (e) {
          b.disabled = false;
          toast(e.message);
        }
      };
    });
  }

  async function reportsPage(selected = null) {
    const host = document.querySelector("#content");
    if (!selected) {
      host.innerHTML =
        pageHead("Reports", "Choose a project report to view its filters and data.") +
        '<div class="panel report-list">' +
        reportNames
          .map(
            (n) =>
              '<button class="report-list-item" data-select-report="' +
              esc(n) +
              '"><span>' +
              esc(n) +
              "</span><span>Open report →</span></button>"
          )
          .join("") +
        "</div>";
      host.querySelectorAll("[data-select-report]").forEach((b) => {
        b.onclick = () => reportsPage(b.dataset.selectReport);
      });
      return;
    }

    const specs = reportFilterMap[selected] || [
      ["from_date", "From Date", "Date"],
      ["to_date", "To Date", "Date"],
      ["company", "Company", "Link", "Company"],
    ];
    const defaultCompany = specs.some(([fn]) => fn === "company") ? await getDefaultCompany() : "";
    const fields = specs.map(([fieldname, label, fieldtype, options]) => ({
      fieldname,
      label,
      fieldtype,
      options,
    }));
    const defaultValues = {
      company: defaultCompany,
      from_date: daysAgoIso(30),
      to_date: todayIso(),
      report_date: todayIso(),
      period: "Monthly",
      based_on: "Item",
    };

    host.innerHTML =
      '<div class="detail-toolbar"><button class="button" id="reports-back">← All reports</button></div>' +
      pageHead(selected, "Set filters, then run the report.") +
      '<div class="panel report-filter-panel"><div class="form-grid">' +
      fields.map((f) => fieldControl(f, defaultValues[f.fieldname] ?? "")).join("") +
      '</div><button class="button button-primary" id="run-report">Run report</button></div><div id="report-result"></div>';

    host.querySelector("#reports-back").onclick = () => reportsPage();
    bindLinks(host, fields);
    host.querySelector("#run-report").onclick = async () => {
      const result = host.querySelector("#report-result");
      const filters = {};
      fields.forEach((f) => {
        const el = host.querySelector('[data-field="' + f.fieldname + '"]');
        if (el && el.value) filters[f.fieldname] = el.value;
      });
      result.innerHTML = '<div class="panel loading-line">Running report…</div>';
      try {
        const data = await api("frappe.desk.query_report.run", { report_name: selected, filters });
        const cols = data.columns || [];
        const rows = (data.result || []).filter((r) => r != null);
        if (!cols.length && !rows.length) {
          result.innerHTML = '<div class="panel"><div class="empty">No report data found.</div></div>';
          return;
        }
        result.innerHTML =
          '<div class="panel"><h2>Results</h2><div class="table-wrap"><table class="data-table"><thead><tr>' +
          cols.map((c) => "<th>" + esc(typeof c === "string" ? c.split(":")[0] : c.label || c.fieldname) + "</th>").join("") +
          "</tr></thead><tbody>" +
          (rows.length
            ? rows
                .map(
                  (row) =>
                    "<tr>" +
                    cols
                      .map((c, i) => {
                        const key = typeof c === "string" ? c.split(":")[0] : c.fieldname;
                        const val = Array.isArray(row) ? row[i] : row[key];
                        return "<td>" + esc(val ?? "") + "</td>";
                      })
                      .join("") +
                    "</tr>"
                )
                .join("")
            : '<tr><td colspan="' + Math.max(cols.length, 1) + '" class="empty">No records found.</td></tr>') +
          "</tbody></table></div></div>";
      } catch (e) {
        result.innerHTML = '<div class="error-box">' + esc(e.message) + "</div>";
      }
    };
  }

  const flowActionsMap = {
    "Material Request": (doc, name) =>
      doc.docstatus === 1 && doc.status !== "Stopped"
        ? [
            {
              label: "＋ Create Purchase Order",
              targetDt: "Purchase Order",
              method: "erpnext.stock.doctype.material_request.material_request.make_purchase_order",
              args: { source_name: name },
              primary: true,
            },
            {
              label: "＋ Create Request for Quotation",
              targetDt: "Request for Quotation",
              method: "erpnext.stock.doctype.material_request.material_request.make_request_for_quotation",
              args: { source_name: name },
            },
            {
              label: "＋ Create Supplier Quotation",
              targetDt: "Supplier Quotation",
              method: "erpnext.stock.doctype.material_request.material_request.make_supplier_quotation",
              args: { source_name: name },
            },
          ]
        : [],
    "Request for Quotation": (doc, name) => {
      if (doc.docstatus !== 1) return [];
      const suppliers = (doc.suppliers || []).map((s) => s.supplier).filter(Boolean);
      if (!suppliers.length) {
        return [
          {
            label: "＋ Create Supplier Quotation",
            targetDt: "Supplier Quotation",
            method: "erpnext.buying.doctype.request_for_quotation.request_for_quotation.make_supplier_quotation_from_rfq",
            args: { source_name: name },
            primary: true,
          },
        ];
      }
      return suppliers.map((sup, idx) => ({
        label: suppliers.length === 1 ? "＋ Create Supplier Quotation" : "＋ Create Supplier Quotation · " + sup,
        targetDt: "Supplier Quotation",
        method: "erpnext.buying.doctype.request_for_quotation.request_for_quotation.make_supplier_quotation_from_rfq",
        args: { source_name: name, for_supplier: sup },
        primary: idx === 0,
      }));
    },
    "Supplier Quotation": (doc, name) =>
      doc.docstatus === 1
        ? [
            {
              label: "＋ Create Purchase Order",
              targetDt: "Purchase Order",
              method: "erpnext.buying.doctype.supplier_quotation.supplier_quotation.make_purchase_order",
              args: { source_name: name },
              primary: true,
            },
          ]
        : [],
    "Purchase Order": (doc, name) => {
      if (doc.docstatus !== 1) return [];
      const actions = [];
      if (Number(doc.per_received || 0) < 100) {
        actions.push({
          label: "＋ Create Purchase Receipt",
          targetDt: "Purchase Receipt",
          method: "erpnext.buying.doctype.purchase_order.purchase_order.make_purchase_receipt",
          args: { source_name: name },
          primary: true,
        });
      }
      if (Number(doc.per_billed || 0) < 100) {
        actions.push({
          label: "＋ Create Purchase Invoice",
          targetDt: "Purchase Invoice",
          method: "erpnext.buying.doctype.purchase_order.purchase_order.make_purchase_invoice",
          args: { source_name: name },
          primary: Number(doc.per_received || 0) >= 100,
        });
      }
      if (Number(doc.per_billed || 0) < 100) {
        actions.push({
          label: "＋ Create Payment",
          targetDt: "Payment Entry",
          method: "erpnext.accounts.doctype.payment_entry.payment_entry.get_payment_entry",
          args: { dt: "Purchase Order", dn: name },
        });
      }
      return actions;
    },
    "Purchase Receipt": (doc, name) =>
      doc.docstatus === 1 && Number(doc.per_billed || 0) < 100
        ? [
            {
              label: "Create New Purchase Invoice",
              targetDt: "Purchase Invoice",
              method: "frappe.model.mapper.make_mapped_doc",
              args: {
                method: "erpnext.stock.doctype.purchase_receipt.purchase_receipt.make_purchase_invoice",
                source_name: name,
              },
              primary: true,
            },
          ]
        : [],
    "Purchase Invoice": (doc, name) =>
      doc.docstatus === 1 && Number(doc.outstanding_amount || 0) > 0
        ? [
            {
              label: "＋ Create Payment",
              targetDt: "Payment Entry",
              method: "erpnext.accounts.doctype.payment_entry.payment_entry.get_payment_entry",
              args: { dt: "Purchase Invoice", dn: name },
              primary: true,
            },
          ]
        : [],
    Opportunity: (doc, name) => [
      {
        label: "＋ Create Quotation",
        targetDt: "Quotation",
        method: "erpnext.crm.doctype.opportunity.opportunity.make_quotation",
        args: { source_name: name },
        primary: true,
      },
    ],
    Quotation: (doc, name) =>
      doc.docstatus === 1
        ? [
            {
              label: "＋ Create Sales Order",
              targetDt: "Sales Order",
              method: "erpnext.selling.doctype.quotation.quotation.make_sales_order",
              args: { source_name: name },
              primary: true,
            },
          ]
        : [],
    "Sales Order": (doc, name) => {
      if (doc.docstatus !== 1) return [];
      const actions = [];
      if (Number(doc.per_delivered || 0) < 100) {
        actions.push({
          label: "＋ Create Delivery Note",
          targetDt: "Delivery Note",
          method: "erpnext.selling.doctype.sales_order.sales_order.make_delivery_note",
          args: { source_name: name },
          primary: true,
        });
      }
      if (Number(doc.per_billed || 0) < 100) {
        actions.push({
          label: "＋ Create Sales Invoice",
          targetDt: "Sales Invoice",
          method: "erpnext.selling.doctype.sales_order.sales_order.make_sales_invoice",
          args: { source_name: name },
          primary: Number(doc.per_delivered || 0) >= 100,
        });
      }
      if (Number(doc.per_billed || 0) < 100) {
        actions.push({
          label: "＋ Create Payment",
          targetDt: "Payment Entry",
          method: "erpnext.accounts.doctype.payment_entry.payment_entry.get_payment_entry",
          args: { dt: "Sales Order", dn: name },
        });
      }
      return actions;
    },
    "Delivery Note": (doc, name) =>
      doc.docstatus === 1 && Number(doc.per_billed || 0) < 100
        ? [
            {
              label: "＋ Create Sales Invoice",
              targetDt: "Sales Invoice",
              method: "erpnext.stock.doctype.delivery_note.delivery_note.make_sales_invoice",
              args: { source_name: name },
              primary: true,
            },
          ]
        : [],
    "Sales Invoice": (doc, name) =>
      doc.docstatus === 1 && Number(doc.outstanding_amount || 0) > 0
        ? [
            {
              label: "＋ Create Payment",
              targetDt: "Payment Entry",
              method: "erpnext.accounts.doctype.payment_entry.payment_entry.get_payment_entry",
              args: { dt: "Sales Invoice", dn: name },
              primary: true,
            },
          ]
        : [],
  };

  async function addRelatedRecordActions(dt, name) {
    const host = document.querySelector("#content");
    let doc;
    try {
      doc = await api("frappe.client.get", { doctype: dt, name });
    } catch (_) {
      return;
    }

    if (dt === "Lead") {
      const panel = document.createElement("section");
      panel.className = "panel related-panel";
      panel.innerHTML = '<h2>Related records</h2><p class="muted">Create or open documents linked to this lead.</p><div class="related-actions"></div>';
      const actions = panel.querySelector(".related-actions");
      const addButton = (label, handler, primary = false) => {
        const b = document.createElement("button");
        b.className = "button" + (primary ? " button-primary" : "");
        b.textContent = label;
        b.onclick = handler;
        actions.append(b);
      };
      addButton(
        "＋ Create opportunity",
        async () => {
          try {
            const mapped = await api("erpnext.crm.doctype.lead.lead.make_opportunity", { source_name: name });
            await recordForm("Opportunity", mapped, true);
          } catch (e) {
            toast(e.message);
          }
        },
        true
      );
      let customers = [];
      let opportunities = [];
      try {
        customers = await api("frappe.client.get_list", {
          doctype: "Customer",
          fields: ["name"],
          filters: { lead_name: name },
          limit_page_length: 20,
        });
      } catch (_) {}
      try {
        opportunities = await api("frappe.client.get_list", {
          doctype: "Opportunity",
          fields: ["name"],
          filters: { opportunity_from: "Lead", party_name: name },
          limit_page_length: 20,
        });
      } catch (_) {}
      if (doc.customer && !customers.some((c) => c.name === doc.customer)) customers.unshift({ name: doc.customer });
      if (customers.length) {
        customers.forEach((c) => addButton("Open customer · " + c.name, () => detail("Customer", c.name)));
      } else {
        addButton("＋ Create customer", async () => {
          try {
            const mapped = await api("erpnext.crm.doctype.lead.lead.make_customer", { source_name: name });
            await recordForm("Customer", mapped, true);
          } catch (e) {
            toast(e.message);
          }
        });
      }
      opportunities.forEach((o) => addButton("Open opportunity · " + o.name, () => detail("Opportunity", o.name)));
      host.append(panel);
      return;
    }

    const flowFactory = flowActionsMap[dt];
    const flowActions = (flowFactory ? flowFactory(doc, name) : []).filter((a) => allowedByRole(a.targetDt, currentRoles));
    if (flowActions.length) {
      const panel = document.createElement("section");
      panel.className = "panel related-panel";
      panel.innerHTML =
        '<h2>Next steps</h2><p class="muted">Create connected transactions directly from this ' +
        esc(dt.toLowerCase()) +
        ' with items and details carried forward.</p><div class="related-actions"></div>';
      const actions = panel.querySelector(".related-actions");
      flowActions.forEach((act) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "button" + (act.primary ? " button-primary" : "");
        b.textContent = act.label;
        b.onclick = async () => {
          b.disabled = true;
          b.textContent = "Creating " + act.targetDt + "...";
          try {
            const mapped = await api(act.method, act.args);
            await recordForm(act.targetDt, mapped, true);
          } catch (e) {
            b.disabled = false;
            b.textContent = act.label;
            toast(e.message);
          }
        };
        actions.append(b);
      });
      host.append(panel);
    }

    if (dt === "Opportunity" && doc.opportunity_from === "Lead" && doc.party_name) {
      const panel = document.createElement("section");
      panel.className = "panel related-panel";
      panel.innerHTML = '<h2>Source lead</h2><button type="button" class="button related-open"></button>';
      const b = panel.querySelector(".related-open");
      b.textContent = "Open lead · " + doc.party_name;
      b.onclick = () => detail("Lead", doc.party_name);
      host.append(panel);
    } else if (dt === "Customer" && doc.lead_name) {
      const panel = document.createElement("section");
      panel.className = "panel related-panel";
      panel.innerHTML = '<h2>Source lead</h2><button type="button" class="button related-open"></button>';
      const b = panel.querySelector(".related-open");
      b.textContent = "Open lead · " + doc.lead_name;
      b.onclick = () => detail("Lead", doc.lead_name);
      host.append(panel);
    }
  }

  async function enhanceRecordLinks(dt, name) {
    const host = document.querySelector("#content");
    let doc;
    let meta;
    try {
      [doc, meta] = await Promise.all([api("frappe.client.get", { doctype: dt, name }), metadata(dt)]);
    } catch (_) {
      return;
    }
    const available = new Set(Object.values(dtMap));
    const fields = (meta?.fields || []).filter(
      (f) => f.fieldname && !f.hidden && !layoutFieldTypes.has(f.fieldtype) && f.fieldtype !== "Table"
    );
    const items = host.querySelectorAll(".detail-grid .detail-item");
    fields.forEach((f, i) => {
      const value = doc[f.fieldname];
      const target = f.fieldtype === "Dynamic Link" ? doc[f.options] || doc.opportunity_from : f.options;
      if (!value || !available.has(target) || !items[i]) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "link-button record-link";
      button.textContent = value;
      button.onclick = () => detail(target, value).catch((e) => toast(e.message));
      items[i].querySelector("b")?.replaceChildren(button);
    });

    const tables = (meta?.fields || []).filter((f) => f.fieldtype === "Table" && !f.hidden);
    const panels = [...host.querySelectorAll(".child-panel")];
    let panelIndex = 0;
    for (const table of tables) {
      const rows = doc[table.fieldname] || [];
      if (!rows.length) continue;
      const panel = panels[panelIndex++];
      if (!panel) continue;
      const child = await metadata(table.options).catch(() => null);
      const cols = (child?.fields || []).filter(
        (f) => f.fieldname && !f.hidden && !layoutFieldTypes.has(f.fieldtype) && f.fieldtype !== "Table"
      );
      const trNodes = panel.querySelectorAll("tbody tr");
      rows.forEach((row, rowIndex) => {
        const cells = trNodes[rowIndex]?.querySelectorAll("td") || [];
        cols.forEach((f, colIndex) => {
          const value = row[f.fieldname];
          const target = f.fieldtype === "Dynamic Link" ? row[f.options] || row.reference_doctype : f.options;
          const dynamicName = f.fieldname === "reference_name" ? row.reference_doctype : null;
          const linkTarget = dynamicName || target;
          if (!value || !available.has(linkTarget) || !cells[colIndex]) return;
          const button = document.createElement("button");
          button.type = "button";
          button.className = "link-button record-link";
          button.textContent = value;
          button.onclick = () => detail(linkTarget, value).catch((e) => toast(e.message));
          cells[colIndex].replaceChildren(button);
        });
      });
    }
  }

  const relatedQueryMap = {
    "Supplier Quotation": [["Purchase Order Item", "Purchase Order", "supplier_quotation"]],
    "Request for Quotation": [
      ["Supplier Quotation Item", "Supplier Quotation", "request_for_quotation"],
      ["Purchase Order Item", "Purchase Order", "request_for_quotation"],
    ],
    "Material Request": [
      ["Request for Quotation Item", "Request for Quotation", "material_request"],
      ["Supplier Quotation Item", "Supplier Quotation", "material_request"],
      ["Purchase Order Item", "Purchase Order", "material_request"],
    ],
    "Purchase Order": [
      ["Purchase Receipt Item", "Purchase Receipt", "purchase_order"],
      ["Purchase Invoice Item", "Purchase Invoice", "purchase_order"],
      ["Payment Entry Reference", "Payment Entry", "reference_name", { reference_doctype: "Purchase Order" }],
    ],
    "Purchase Receipt": [["Purchase Invoice Item", "Purchase Invoice", "purchase_receipt"]],
    Opportunity: [["Quotation", "Quotation", { opportunity: true }]],
    Quotation: [["Sales Order Item", "Sales Order", "prevdoc_docname"]],
    "Sales Order": [
      ["Delivery Note Item", "Delivery Note", "against_sales_order"],
      ["Sales Invoice Item", "Sales Invoice", "sales_order"],
      ["Payment Entry Reference", "Payment Entry", "reference_name", { reference_doctype: "Sales Order" }],
    ],
    "Delivery Note": [["Sales Invoice Item", "Sales Invoice", "delivery_note"]],
    "Sales Invoice": [["Payment Entry Reference", "Payment Entry", "reference_name", { reference_doctype: "Sales Invoice" }]],
    "Purchase Invoice": [["Payment Entry Reference", "Payment Entry", "reference_name", { reference_doctype: "Purchase Invoice" }]],
    Supplier: [
      ["Supplier Quotation", "Supplier", { supplier: true }],
      ["Purchase Order", "Supplier", { supplier: true }],
      ["Purchase Receipt", "Supplier", { supplier: true }],
      ["Purchase Invoice", "Supplier", { supplier: true }],
      ["Payment Entry", "Party", { party_type: "Supplier", party: true }],
    ],
    Customer: [
      ["Quotation", "Quotation Party", { quotation_to: "Customer", party_name: true }],
      ["Sales Order", "Customer", { customer: true }],
      ["Sales Invoice", "Customer", { customer: true }],
      ["Payment Entry", "Party", { party_type: "Customer", party: true }],
    ],
  };

  async function addCrossReferences(dt, name) {
    const specs = relatedQueryMap[dt] || [];
    const found = [];
    try {
      const doc = await api("frappe.client.get", { doctype: dt, name });
      const available = new Set(Object.values(dtMap));
      if (doc.opportunity && available.has("Opportunity")) found.push(["Opportunity", doc.opportunity]);
      (doc.items || []).forEach((row) => {
        [
          ["material_request", "Material Request"],
          ["request_for_quotation", "Request for Quotation"],
          ["supplier_quotation", "Supplier Quotation"],
          ["purchase_order", "Purchase Order"],
          ["purchase_receipt", "Purchase Receipt"],
          ["prevdoc_docname", "Quotation"],
          ["against_sales_order", "Sales Order"],
          ["sales_order", "Sales Order"],
          ["delivery_note", "Delivery Note"],
        ].forEach(([field, targetDt]) => {
          if (row[field] && available.has(targetDt)) found.push([targetDt, row[field]]);
        });
      });
      if (["Purchase Receipt", "Purchase Invoice"].includes(dt)) {
        try {
          const items = doc.items || [];
          const purchaseOrders = [...new Set(items.map((row) => row.purchase_order).filter(Boolean))];
          const purchaseOrderItems = [...new Set(items.map((row) => row.purchase_order_item).filter(Boolean))];
          purchaseOrders.forEach((purchaseOrder) => found.push(["Purchase Order", purchaseOrder]));
          if (purchaseOrders.length) {
            for (const [source, target] of [
              ["Purchase Receipt Item", "Purchase Receipt"],
              ["Purchase Invoice Item", "Purchase Invoice"],
            ]) {
              const filters = purchaseOrderItems.length
                ? { purchase_order_item: ["in", purchaseOrderItems] }
                : { purchase_order: ["in", purchaseOrders] };
              const rows = await api("frappe.client.get_list", {
                doctype: source,
                fields: ["parent"],
                filters,
                limit_page_length: 100,
              });
              rows.forEach((row) => found.push([target, row.parent]));
            }
          }
        } catch (error) {
          toast("Could not load related purchase documents: " + error.message);
        }
      }
      (doc.references || []).forEach((row) => {
        if (row.reference_doctype && row.reference_name && available.has(row.reference_doctype)) {
          found.push([row.reference_doctype, row.reference_name]);
        }
      });
    } catch (_) {}
    for (const [source, target, fieldOrFilters, fixed = {}] of specs) {
      try {
        if (source.endsWith(" Item") || source === "Payment Entry Reference") {
          const field = typeof fieldOrFilters === "string" ? fieldOrFilters : null;
          const filters = { ...(fixed || {}) };
          if (field) filters[field] = name;
          else Object.entries(fieldOrFilters || {}).forEach(([k, v]) => (filters[k] = v === true ? name : v));
          const rows = await api("frappe.client.get_list", {
            doctype: source,
            parent: target,
            fields: ["parent"],
            filters,
            limit_page_length: 50,
          });
          rows.forEach((r) => found.push([target, r.parent]));
        } else {
          const filters = {};
          Object.entries(fieldOrFilters || {}).forEach(([k, v]) => (filters[k] = v === true ? name : v));
          const rows = await api("frappe.client.get_list", {
            doctype: source,
            fields: ["name"],
            filters,
            limit_page_length: 25,
            order_by: "modified desc",
          });
          rows.forEach((r) => found.push([source, r.name]));
        }
      } catch (_) {}
    }

    const unique = [...new Map(found.filter(([target, record]) => target !== dt && record).map((x) => [x.join("\u0000"), x])).values()];
    if (!unique.length) return;
    const host = document.querySelector("#content");
    const panel = document.createElement("section");
    panel.className = "panel related-panel";
    const heading = document.createElement("h2");
    heading.textContent = "Related documents";
    panel.append(heading);
    const actions = document.createElement("div");
    actions.className = "related-actions";
    unique.forEach(([target, record]) => {
      const b = document.createElement("button");
      b.className = "button";
      b.textContent = "Open " + target + " · " + record;
      b.onclick = () => detail(target, record).catch((e) => toast(e.message));
      actions.append(b);
    });
    panel.append(actions);
    host.append(panel);
  }

  async function addOpportunityCustomerActions(name) {
    const host = document.querySelector("#content");
    let doc;
    try {
      doc = await api("frappe.client.get", { doctype: "Opportunity", name });
    } catch (_) {
      return;
    }
    const panel = document.createElement("section");
    panel.className = "panel related-panel";
    panel.innerHTML =
      '<h2>Customer</h2><p class="muted">Open the customer related to this opportunity, or create one from this opportunity.</p><div class="related-actions"></div>';
    const actions = panel.querySelector(".related-actions");
    const add = (label, handler, primary = false) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "button" + (primary ? " button-primary" : "");
      button.textContent = label;
      button.onclick = handler;
      actions.append(button);
    };
    let customers = [];
    try {
      customers = await api("frappe.client.get_list", {
        doctype: "Customer",
        fields: ["name"],
        filters: { opportunity_name: name },
        limit_page_length: 20,
      });
    } catch (_) {}
    if (doc.opportunity_from === "Customer" && doc.party_name && !customers.some((c) => c.name === doc.party_name)) {
      customers.unshift({ name: doc.party_name });
    }
    if (doc.opportunity_from === "Lead" && doc.party_name) {
      try {
        const fromLead = await api("frappe.client.get_list", {
          doctype: "Customer",
          fields: ["name"],
          filters: { lead_name: doc.party_name },
          limit_page_length: 20,
        });
        fromLead.forEach((c) => {
          if (!customers.some((existing) => existing.name === c.name)) customers.push(c);
        });
      } catch (_) {}
    }
    if (customers.length) {
      customers.forEach((c) => add("Open customer · " + c.name, () => detail("Customer", c.name)));
    } else if (doc.opportunity_from !== "Customer" && allowedByRole("Customer", currentRoles)) {
      add(
        "＋ Create customer from opportunity",
        async () => {
          try {
            const mapped = await api("erpnext.crm.doctype.opportunity.opportunity.make_customer", { source_name: name });
            await recordForm("Customer", mapped, true);
          } catch (e) {
            toast(e.message);
          }
        },
        true
      );
    }
    if (actions.childElementCount) host.append(panel);
  }

  async function detail(dt, name) {
    await baseDetail(dt, name);
    await addRelatedRecordActions(dt, name);
    await enhanceRecordLinks(dt, name);
    await addCrossReferences(dt, name);
    if (dt === "Opportunity") await addOpportunityCustomerActions(name);
  }

  start().catch((e) => {
    if (e.message !== "Your session expired.") {
      app.innerHTML = '<main class="content"><div class="error-box">' + esc(e.message) + "</div></main>";
    }
  });
})();
