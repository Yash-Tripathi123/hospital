const icons = {
  dashboard: '<svg viewBox="0 0 24 24"><path d="M3 13h8V3H3z"/><path d="M13 21h8V11h-8z"/><path d="M13 3v6h8V3z"/><path d="M3 21h8v-6H3z"/></svg>',
  users: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  stethoscope: '<svg viewBox="0 0 24 24"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V4a2 2 0 0 0-2-2h-1a.3.3 0 1 0 .2.3"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>',
  bed: '<svg viewBox="0 0 24 24"><path d="M2 4v16"/><path d="M2 12h20"/><path d="M22 9v11"/><path d="M6 12V7h4a2 2 0 0 1 2 2v3"/></svg>',
  flask: '<svg viewBox="0 0 24 24"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7 16h10"/></svg>',
  pill: '<svg viewBox="0 0 24 24"><path d="m10.5 20.5 10-10a4.95 4.95 0 0 0-7-7l-10 10a4.95 4.95 0 0 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>',
  receipt: '<svg viewBox="0 0 24 24"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2z"/><path d="M8 7h8"/><path d="M8 12h8"/><path d="M8 17h5"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 7.4A9 9 0 1 1 12 3Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m20 6-11 11-5-5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
};

const state = {
  module: "overview",
  mode: "table",
  filter: "All",
  search: "",
  patients: [
    { id: "P-1001", name: "Anaya Rao", age: 34, gender: "Female", ward: "ICU", condition: "Critical", doctor: "Dr. Meera Kapoor", bill: 184500, status: "Admitted" },
    { id: "P-1002", name: "Kabir Shah", age: 52, gender: "Male", ward: "Cardiology", condition: "High", doctor: "Dr. Arjun Menon", bill: 76500, status: "Admitted" },
    { id: "P-1003", name: "Riya Malhotra", age: 27, gender: "Female", ward: "OPD", condition: "Low", doctor: "Dr. Sana Qureshi", bill: 2400, status: "Observation" },
    { id: "P-1004", name: "Om Prakash", age: 68, gender: "Male", ward: "Neurology", condition: "Medium", doctor: "Dr. Veer Sethi", bill: 112000, status: "Surgery Prep" },
    { id: "P-1005", name: "Tara Iyer", age: 8, gender: "Female", ward: "Pediatrics", condition: "Medium", doctor: "Dr. Nisha Bedi", bill: 18600, status: "Admitted" }
  ],
  doctors: [
    { id: "D-201", name: "Dr. Meera Kapoor", specialty: "Critical Care", patients: 14, shift: "Morning", rating: 4.9, status: "Available" },
    { id: "D-202", name: "Dr. Arjun Menon", specialty: "Cardiology", patients: 18, shift: "Evening", rating: 4.8, status: "In Surgery" },
    { id: "D-203", name: "Dr. Sana Qureshi", specialty: "General Medicine", patients: 23, shift: "Morning", rating: 4.7, status: "Available" },
    { id: "D-204", name: "Dr. Veer Sethi", specialty: "Neurology", patients: 11, shift: "Night", rating: 4.9, status: "Rounds" }
  ],
  appointments: [
    { id: "A-401", patient: "Riya Malhotra", doctor: "Dr. Sana Qureshi", time: "09:30", type: "OPD", status: "Checked In" },
    { id: "A-402", patient: "Kabir Shah", doctor: "Dr. Arjun Menon", time: "10:15", type: "Echo Review", status: "Waiting" },
    { id: "A-403", patient: "Tara Iyer", doctor: "Dr. Nisha Bedi", time: "11:00", type: "Pediatric Follow-up", status: "Scheduled" },
    { id: "A-404", patient: "Anaya Rao", doctor: "Dr. Meera Kapoor", time: "12:30", type: "ICU Family Brief", status: "Priority" }
  ],
  labs: [
    { id: "L-901", patient: "Anaya Rao", test: "ABG + Electrolytes", priority: "High", status: "Processing", tat: "18 min" },
    { id: "L-902", patient: "Om Prakash", test: "MRI Brain", priority: "High", status: "Queued", tat: "45 min" },
    { id: "L-903", patient: "Riya Malhotra", test: "CBC", priority: "Low", status: "Completed", tat: "10 min" }
  ],
  pharmacy: [
    { id: "M-501", name: "Meropenem 1g", stock: 42, reorder: 30, category: "Antibiotic", status: "Healthy" },
    { id: "M-502", name: "Insulin Glargine", stock: 18, reorder: 25, category: "Diabetes", status: "Reorder" },
    { id: "M-503", name: "Noradrenaline", stock: 9, reorder: 12, category: "Critical Care", status: "Urgent" },
    { id: "M-504", name: "Paracetamol IV", stock: 130, reorder: 50, category: "Analgesic", status: "Healthy" }
  ],
  wards: [
    { name: "ICU", beds: 24, occupied: 20, nurseRatio: "1:2", status: "High Load" },
    { name: "Emergency", beds: 18, occupied: 14, nurseRatio: "1:4", status: "Active" },
    { name: "General", beds: 110, occupied: 78, nurseRatio: "1:8", status: "Stable" },
    { name: "Pediatrics", beds: 36, occupied: 21, nurseRatio: "1:5", status: "Stable" }
  ]
};

const modules = [
  { id: "overview", label: "Overview", icon: "dashboard" },
  { id: "patients", label: "Patients", icon: "users" },
  { id: "doctors", label: "Doctors", icon: "stethoscope" },
  { id: "appointments", label: "Appointments", icon: "calendar" },
  { id: "wards", label: "Wards", icon: "bed" },
  { id: "labs", label: "Laboratory", icon: "flask" },
  { id: "pharmacy", label: "Pharmacy", icon: "pill" },
  { id: "billing", label: "Billing", icon: "receipt" },
  { id: "analytics", label: "Analytics", icon: "chart" }
];

const moduleMeta = {
  overview: ["Overview", "Operations Dashboard"],
  patients: ["Registry", "Patient Management"],
  doctors: ["Clinical Team", "Doctor Management"],
  appointments: ["Scheduling", "Appointments"],
  wards: ["Capacity", "Ward & Bed Management"],
  labs: ["Diagnostics", "Laboratory Orders"],
  pharmacy: ["Inventory", "Pharmacy Stock"],
  billing: ["Finance", "Billing & Insurance"],
  analytics: ["Insights", "Hospital Analytics"]
};

const formatMoney = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
const initials = (name) => name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
const iconSvg = (name) => icons[name] || icons.dashboard;
const icon = (name) => `<span data-icon="${name}">${iconSvg(name)}</span>`;

function init() {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = iconSvg(el.dataset.icon);
  });
  renderNav();
  bindEvents();
  render();
  loadHospitalData();
}

async function loadHospitalData() {
  try {
    const response = await fetch("/api/bootstrap");
    if (!response.ok) throw new Error("Unable to load database records");
    const data = await response.json();
    Object.assign(state, data);
    render();
  } catch (error) {
    console.warn("Using in-memory starter data because the database API is unavailable.", error);
  }
}

function bindEvents() {
  document.getElementById("globalSearch").addEventListener("input", (event) => {
    state.search = event.target.value.toLowerCase();
    renderContent();
  });

  document.getElementById("moduleNav").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-module]");
    if (!button) return;
    state.module = button.dataset.module;
    state.filter = "All";
    render();
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme === "dark";
    document.documentElement.dataset.theme = dark ? "" : "dark";
    document.querySelector('#themeToggle [data-icon]').innerHTML = iconSvg(dark ? "moon" : "sun");
  });

  document.getElementById("quickAdmit").addEventListener("click", () => openDialog("patient"));

  document.getElementById("viewMode").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-mode]");
    if (!button) return;
    state.mode = button.dataset.mode;
    document.querySelectorAll("#viewMode button").forEach((item) => item.classList.toggle("active", item === button));
    renderContent();
  });

  document.getElementById("recordForm").addEventListener("submit", (event) => {
    if (event.submitter?.value !== "default") return;
    event.preventDefault();
    saveDialog();
  });
}

function renderNav() {
  document.getElementById("moduleNav").innerHTML = modules.map((module) => `
    <button type="button" class="${module.id === state.module ? "active" : ""}" data-module="${module.id}">
      ${icon(module.icon)}
      ${module.label}
    </button>
  `).join("");
}

function render() {
  renderNav();
  renderKpis();
  const [eyebrow, title] = moduleMeta[state.module];
  document.getElementById("moduleEyebrow").textContent = eyebrow;
  document.getElementById("moduleTitle").textContent = title;
  renderContent();
}

function renderKpis() {
  const totalPatients = state.patients.length;
  const critical = state.patients.filter((patient) => patient.condition === "Critical").length;
  const occupied = state.wards.reduce((sum, ward) => sum + ward.occupied, 0);
  const beds = state.wards.reduce((sum, ward) => sum + ward.beds, 0);
  const revenue = state.patients.reduce((sum, patient) => sum + patient.bill, 0);
  const kpis = [
    ["Patients", totalPatients, `${critical} critical cases under active watch`, "users"],
    ["Bed Occupancy", `${Math.round((occupied / beds) * 100)}%`, `${occupied}/${beds} beds occupied`, "bed"],
    ["Today's Revenue", formatMoney(revenue), "Billing desk collection estimate", "receipt"],
    ["Lab TAT", "24 min", "Median sample-to-report time", "flask"]
  ];

  document.getElementById("kpiGrid").innerHTML = kpis.map(([label, value, note, iconName]) => `
    <article class="kpi-card">
      ${icon(iconName)}
      <strong>${value}</strong>
      <p>${label} · ${note}</p>
    </article>
  `).join("");
}

function renderContent() {
  const content = document.getElementById("moduleContent");
  if (state.mode === "insight") {
    content.innerHTML = renderInsight();
    wireModuleActions();
    return;
  }

  const renderers = {
    overview: renderOverview,
    patients: () => renderEntityTable("patients"),
    doctors: () => renderEntityTable("doctors"),
    appointments: () => renderEntityTable("appointments"),
    wards: renderWards,
    labs: () => renderEntityTable("labs"),
    pharmacy: () => renderEntityTable("pharmacy"),
    billing: renderBilling,
    analytics: renderAnalytics
  };
  content.innerHTML = renderers[state.module]();
  wireModuleActions();
}

function searchRows(rows) {
  if (!state.search) return rows;
  return rows.filter((row) => Object.values(row).join(" ").toLowerCase().includes(state.search));
}

function renderOverview() {
  return `
    <div class="module-grid">
      <div>
        <div class="toolbar">
          <h3>Priority Queue</h3>
          <button class="primary-button" type="button" data-action="appointment">${icon("calendar")}Schedule</button>
        </div>
        <div class="queue-list">
          ${state.patients.slice(0, 5).map((patient, index) => `
            <article class="queue-card">
              <span class="queue-num">${index + 1}</span>
              <div>
                <strong>${patient.name}</strong>
                <p>${patient.ward} · ${patient.doctor}</p>
              </div>
              <span class="risk ${riskClass(patient.condition)}">${patient.condition}</span>
            </article>
          `).join("")}
        </div>
      </div>
      <div class="side-stack">
        ${renderCapacityCard()}
        ${renderQuickActions()}
      </div>
    </div>
  `;
}

function renderEntityTable(type) {
  const data = searchRows(state[type]);
  const config = tableConfig(type);
  return `
    <div class="toolbar">
      <h3>${config.title}</h3>
      <div class="topbar-actions">
        ${config.filter ? `<select id="moduleFilter">${config.filter.map((item) => `<option ${state.filter === item ? "selected" : ""}>${item}</option>`).join("")}</select>` : ""}
        ${config.add ? `<button class="primary-button" type="button" data-action="${config.add}">${icon("plus")}${config.button}</button>` : ""}
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>${config.columns.map((column) => `<th>${column}</th>`).join("")}<th>Action</th></tr></thead>
        <tbody>
          ${data.map((row) => `<tr>${config.map(row)}<td><button class="table-action" title="View details" type="button">${icon("eye")}</button></td></tr>`).join("") || `<tr><td colspan="${config.columns.length + 1}">No matching records found.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function tableConfig(type) {
  const configs = {
    patients: {
      title: "Patient Registry",
      add: "patient",
      button: "New Patient",
      filter: ["All", "Critical", "High", "Medium", "Low"],
      columns: ["Patient", "Age", "Ward", "Condition", "Doctor", "Bill"],
      map: (row) => `
        <td><div class="person-cell"><span class="avatar">${initials(row.name)}</span><div><strong>${row.name}</strong><p>${row.id} · ${row.gender}</p></div></div></td>
        <td>${row.age}</td><td>${row.ward}</td><td><span class="tag ${tagClass(row.condition)}">${row.condition}</span></td><td>${row.doctor}</td><td>${formatMoney(row.bill)}</td>`
    },
    doctors: {
      title: "Doctor Roster",
      add: "doctor",
      button: "Add Doctor",
      columns: ["Doctor", "Specialty", "Patients", "Shift", "Rating", "Status"],
      map: (row) => `
        <td><div class="person-cell"><span class="avatar">${initials(row.name)}</span><strong>${row.name}</strong></div></td>
        <td>${row.specialty}</td><td>${row.patients}</td><td>${row.shift}</td><td>${row.rating}</td><td><span class="tag ${tagClass(row.status)}">${row.status}</span></td>`
    },
    appointments: {
      title: "Appointments",
      add: "appointment",
      button: "Book Slot",
      columns: ["ID", "Patient", "Doctor", "Time", "Type", "Status"],
      map: (row) => `<td>${row.id}</td><td>${row.patient}</td><td>${row.doctor}</td><td>${row.time}</td><td>${row.type}</td><td><span class="tag ${tagClass(row.status)}">${row.status}</span></td>`
    },
    labs: {
      title: "Diagnostic Orders",
      columns: ["Order", "Patient", "Test", "Priority", "Status", "TAT"],
      map: (row) => `<td>${row.id}</td><td>${row.patient}</td><td>${row.test}</td><td><span class="tag ${tagClass(row.priority)}">${row.priority}</span></td><td>${row.status}</td><td>${row.tat}</td>`
    },
    pharmacy: {
      title: "Medicine Inventory",
      columns: ["Code", "Medicine", "Stock", "Reorder At", "Category", "Status"],
      map: (row) => `<td>${row.id}</td><td><strong>${row.name}</strong></td><td>${row.stock}</td><td>${row.reorder}</td><td>${row.category}</td><td><span class="tag ${tagClass(row.status)}">${row.status}</span></td>`
    }
  };
  return configs[type];
}

function renderWards() {
  return `
    <div class="toolbar"><h3>Bed Capacity</h3><button class="primary-button" type="button" data-action="patient">${icon("plus")}Admit Patient</button></div>
    <div class="ward-grid" style="margin-top: 16px;">
      ${state.wards.map((ward) => {
        const percent = Math.round((ward.occupied / ward.beds) * 100);
        return `
          <article class="ward-card">
            <div class="workspace-header">
              <div><span class="eyebrow">${ward.status}</span><h3>${ward.name}</h3></div>
              <span class="tag ${percent > 80 ? "rose" : percent > 65 ? "amber" : "green"}">${percent}%</span>
            </div>
            <p>${ward.occupied}/${ward.beds} beds occupied · Nurse ratio ${ward.nurseRatio}</p>
            <div class="progress"><span style="width:${percent}%"></span></div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderBilling() {
  const rows = searchRows(state.patients);
  const paid = rows.reduce((sum, row) => sum + row.bill, 0);
  return `
    <div class="module-grid">
      <div>${renderEntityTable("patients")}</div>
      <div class="side-stack">
        <article class="metric-card"><span class="eyebrow">Receivables</span><strong>${formatMoney(paid)}</strong><p>Active patient ledger value.</p><div class="progress"><span style="width:72%"></span></div></article>
        <article class="metric-card"><span class="eyebrow">Insurance Claims</span><strong>31</strong><p>8 pending approval, 3 require documents.</p><div class="progress"><span style="width:61%"></span></div></article>
      </div>
    </div>
  `;
}

function renderAnalytics() {
  return `
    <div class="analytics-grid" style="margin-top: 18px;">
      <article class="chart-card"><h3>Admissions This Week</h3>${barChart([32, 48, 44, 58, 62, 41, 35], ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])}</article>
      <article class="chart-card"><h3>Department Load</h3>${barChart([82, 66, 49, 72, 54, 37, 61], ["ICU", "Card", "OPD", "ER", "Neuro", "Ped", "Lab"])}</article>
      <article class="metric-card"><span class="eyebrow">Discharge Efficiency</span><strong>4.6 hrs</strong><p>Average discharge paperwork completion time.</p><div class="progress"><span style="width:69%"></span></div></article>
      <article class="metric-card"><span class="eyebrow">Patient Satisfaction</span><strong>94%</strong><p>From post-visit digital feedback.</p><div class="progress"><span style="width:94%"></span></div></article>
    </div>
  `;
}

function renderInsight() {
  return `
    <div class="module-grid">
      <article class="chart-card">
        <h3>${moduleMeta[state.module][1]} Trend</h3>
        ${barChart([46, 54, 49, 67, 73, 59, 64], ["06", "09", "12", "15", "18", "21", "00"])}
      </article>
      <div class="side-stack">
        <article class="metric-card"><span class="eyebrow">Recommendation</span><strong>Open 6 flex beds</strong><p>ICU and emergency pressure is projected to peak in the next 90 minutes.</p><div class="progress"><span style="width:82%"></span></div></article>
        <article class="metric-card"><span class="eyebrow">Automation</span><strong>12 alerts routed</strong><p>Low stock, delayed lab, and queue escalation rules are active.</p><div class="progress"><span style="width:76%"></span></div></article>
      </div>
    </div>
  `;
}

function renderCapacityCard() {
  const occupied = state.wards.reduce((sum, ward) => sum + ward.occupied, 0);
  const beds = state.wards.reduce((sum, ward) => sum + ward.beds, 0);
  const percent = Math.round((occupied / beds) * 100);
  return `<article class="metric-card"><span class="eyebrow">Capacity Command</span><strong>${percent}% occupied</strong><p>${beds - occupied} beds free across all wards.</p><div class="progress"><span style="width:${percent}%"></span></div></article>`;
}

function renderQuickActions() {
  const actions = [
    ["patient", "Admit", "users"],
    ["appointment", "Schedule", "calendar"],
    ["doctor", "Doctor", "stethoscope"]
  ];
  return `
    <article class="metric-card">
      <span class="eyebrow">Fast Actions</span>
      <div class="quick-grid" style="margin-top: 12px;">
        ${actions.map(([action, label, iconName]) => `<button class="table-action" style="width:100%; min-height:58px;" type="button" data-action="${action}">${icon(iconName)}${label}</button>`).join("")}
      </div>
    </article>
  `;
}

function barChart(values, labels) {
  const max = Math.max(...values);
  return `<div class="bar-chart">${values.map((value, index) => `<div><span style="height:${Math.max(20, (value / max) * 180)}px"></span>${labels[index]}</div>`).join("")}</div>`;
}

function wireModuleActions() {
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => openDialog(button.dataset.action));
  });

  const filter = document.getElementById("moduleFilter");
  if (filter) {
    filter.addEventListener("change", (event) => {
      state.filter = event.target.value;
      if (state.module === "patients" && state.filter !== "All") {
        const rows = state.patients.filter((patient) => patient.condition === state.filter);
        const original = state.patients;
        state.patients = rows;
        document.getElementById("moduleContent").innerHTML = renderEntityTable("patients");
        state.patients = original;
        wireModuleActions();
      } else {
        renderContent();
      }
    });
  }
}

function openDialog(type) {
  const fields = {
    patient: [
      ["name", "Patient Name", "text"], ["age", "Age", "number"], ["gender", "Gender", "select", ["Female", "Male", "Other"]],
      ["ward", "Ward", "select", state.wards.map((ward) => ward.name)], ["condition", "Condition", "select", ["Low", "Medium", "High", "Critical"]],
      ["doctor", "Doctor", "select", state.doctors.map((doctor) => doctor.name)]
    ],
    doctor: [
      ["name", "Doctor Name", "text"], ["specialty", "Specialty", "text"], ["shift", "Shift", "select", ["Morning", "Evening", "Night"]],
      ["status", "Status", "select", ["Available", "Rounds", "In Surgery"]]
    ],
    appointment: [
      ["patient", "Patient", "select", state.patients.map((patient) => patient.name)], ["doctor", "Doctor", "select", state.doctors.map((doctor) => doctor.name)],
      ["time", "Time", "time"], ["type", "Visit Type", "text"], ["status", "Status", "select", ["Scheduled", "Waiting", "Checked In", "Priority"]]
    ]
  };
  document.getElementById("recordForm").dataset.type = type;
  document.getElementById("dialogTitle").textContent = type === "patient" ? "Admit Patient" : type === "doctor" ? "Add Doctor" : "Book Appointment";
  document.getElementById("dialogFields").innerHTML = fields[type].map(([name, label, inputType, options]) => `
    <div class="field">
      <label for="${name}">${label}</label>
      ${inputType === "select"
        ? `<select id="${name}" name="${name}" required>${options.map((option) => `<option>${option}</option>`).join("")}</select>`
        : `<input id="${name}" name="${name}" type="${inputType}" required />`}
    </div>
  `).join("");
  document.getElementById("recordDialog").showModal();
}

async function saveDialog() {
  const form = document.getElementById("recordForm");
  const data = Object.fromEntries(new FormData(form).entries());
  const endpoints = {
    patient: "/api/patients",
    doctor: "/api/doctors",
    appointment: "/api/appointments"
  };
  const collections = {
    patient: "patients",
    doctor: "doctors",
    appointment: "appointments"
  };
  const saveButton = document.getElementById("saveRecord");
  saveButton.disabled = true;
  saveButton.textContent = "Saving...";

  try {
    const response = await fetch(endpoints[form.dataset.type], {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const record = await response.json();
    if (!response.ok) throw new Error(record.error || "Unable to save record");
    state[collections[form.dataset.type]].unshift(record);
    document.getElementById("recordDialog").close();
    form.reset();
    render();
  } catch (error) {
    alert(error.message);
  } finally {
    saveButton.disabled = false;
    saveButton.innerHTML = `${icon("save")}Save Record`;
  }
}

function riskClass(value) {
  return value === "Critical" || value === "High" ? "high" : value === "Medium" ? "medium" : "low";
}

function tagClass(value) {
  if (["Critical", "High", "Urgent", "Priority", "Reorder", "In Surgery"].includes(value)) return "rose";
  if (["Medium", "Waiting", "Queued", "Rounds"].includes(value)) return "amber";
  if (["Low", "Healthy", "Available", "Completed", "Checked In"].includes(value)) return "green";
  return "";
}

init();
