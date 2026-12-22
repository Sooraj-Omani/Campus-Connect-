/* =========================================================
   Campus Connect – Shared helpers (loaded on every page)
   Navigation, browser storage, validation, formatting, toasts.
   ========================================================= */

/* ---------- DOM shortcuts ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/* ---------- Browser storage (demonstration only) ----------
   localStorage keeps data in this browser only. It is NOT a
   shared database and is not secure. If storage is blocked,
   we fall back to an in-memory object for the current page. */
const Store = (() => {
  const memory = {};
  const PREFIX = "cc_";
  function get(key, fallback) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return key in memory ? memory[key] : fallback;
    }
  }
  function set(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); }
    catch (e) { memory[key] = value; }
  }
  function remove(key) {
    try { localStorage.removeItem(PREFIX + key); } catch (e) { delete memory[key]; }
  }
  function clearAll() {
    try {
      Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => localStorage.removeItem(k));
    } catch (e) { Object.keys(memory).forEach(k => delete memory[k]); }
  }
  return { get, set, remove, clearAll };
})();

/* Content data: admin edits are saved over the defaults in data.js */
const DataAPI = {
  events: () => Store.get("events", null) || DEFAULT_EVENTS.slice(),
  saveEvents: list => Store.set("events", list),
  societies: () => Store.get("societies", null) || DEFAULT_SOCIETIES.slice(),
  saveSocieties: list => Store.set("societies", list),
  announcements: () => Store.get("announcements", null) || DEFAULT_ANNOUNCEMENTS.slice(),
  saveAnnouncements: list => Store.set("announcements", list),
  event: id => DataAPI.events().find(e => e.id === id),
  society: id => DataAPI.societies().find(s => s.id === id),

  eventRegs: () => Store.get("event_regs", []),
  saveEventRegs: list => Store.set("event_regs", list),
  societyApps: () => Store.get("society_apps", []),
  saveSocietyApps: list => Store.set("society_apps", list),
  users: () => Store.get("users", []),
  saveUsers: list => Store.set("users", list),
  messages: () => Store.get("messages", []),
  saveMessages: list => Store.set("messages", list),
  feedback: () => Store.get("feedback", []),
  saveFeedback: list => Store.set("feedback", list),

  session: () => {
    const s = Store.get("session", null);
    // A session saved without "Remember me" ends when the browser tab is closed
    let alive = true;
    try { alive = sessionStorage.getItem("cc_alive") === "1"; } catch (e) { /* ignore */ }
    if (s && s.temp && !alive) { Store.remove("session"); return null; }
    return s;
  },
  setSession: s => Store.set("session", s),
  logout: () => Store.remove("session"),

  seatsTaken: eventId => DataAPI.eventRegs().filter(r => r.eventId === eventId && r.status !== "Cancelled").length
};

/* ---------- Dates ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function today() {
  const t = new Date();
  return new Date(t.getFullYear(), t.getMonth(), t.getDate());
}
function formatDate(iso, withWeekday = false) {
  const d = parseDate(iso);
  const base = `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  return withWeekday ? d.toLocaleDateString("en-GB", { weekday: "long" }) + ", " + base : base;
}
function formatTime(hhmm) {
  if (!/^\d{2}:\d{2}$/.test(hhmm)) return hhmm;
  let [h, m] = hhmm.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, "0")} ${ap}`;
}
function daysUntil(iso) {
  return Math.round((parseDate(iso) - today()) / 86400000);
}
function isUpcoming(ev) { return daysUntil(ev.date) >= 0; }
function relativeDay(iso) {
  const n = daysUntil(iso);
  if (n === 0) return "Today";
  if (n === 1) return "Tomorrow";
  if (n > 1) return `In ${n} days`;
  return "Completed";
}
function formatDateTime(ts) {
  const d = new Date(ts);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
}

function catClass(category) {
  return "cat-" + String(category || "").toLowerCase();
}

/* ---------- Toast messages ---------- */
function toast(message, type = "") {
  let area = $(".toast-area");
  if (!area) {
    area = document.createElement("div");
    area.className = "toast-area";
    area.setAttribute("role", "status");
    area.setAttribute("aria-live", "polite");
    document.body.appendChild(area);
  }
  const el = document.createElement("div");
  el.className = "toast " + type;
  el.textContent = message;
  area.appendChild(el);
  setTimeout(() => el.remove(), 3800);
}

function showAlert(el, type, html) {
  if (!el) return;
  el.className = "alert " + type;
  el.innerHTML = html;
  el.hidden = false;
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: false });
}

/* ---------- Form validation ---------- */
const Validators = {
  required: (msg = "This field is required.") => v => (String(v).trim() === "" ? msg : ""),
  email: (msg = "Enter a valid email address, e.g. name@example.com.") =>
    v => (v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? msg : ""),
  studentId: (msg = "Student ID must look like STD_12345.") =>
    v => (v && !/^STD_\d{5}$/i.test(v.trim()) ? msg : ""),
  minLength: (n, msg) => v => (v && v.trim().length < n ? (msg || `Enter at least ${n} characters.`) : ""),
  maxLength: (n, msg) => v => (v && v.trim().length > n ? (msg || `Keep this under ${n} characters.`) : ""),
  name: (msg = "Use letters and spaces only (at least 3 characters).") =>
    v => (v && !/^[A-Za-z][A-Za-z .'-]{2,}$/.test(v.trim()) ? msg : ""),
  phone: (msg = "Enter a valid mobile number, e.g. 03001234567.") =>
    v => (v && !/^(\+92|0)3\d{9}$/.test(v.replace(/[\s-]/g, "")) ? msg : ""),
  password: (msg = "Use 8+ characters with at least one letter and one number.") =>
    v => (v && !(v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v)) ? msg : ""),
  matches: (otherName, msg = "Passwords do not match.") =>
    (v, form) => (v !== form.elements[otherName].value ? msg : ""),
  checked: (msg = "Please tick this box to continue.") => (v, form, input) => (!input.checked ? msg : ""),
  radio: (msg = "Please choose an option.") =>
    (v, form, input) => (!form.querySelector(`input[name="${input.name}"]:checked`) ? msg : "")
};

/**
 * Attach validation to a form.
 * rules = { fieldName: [validatorFn, ...] }
 * onValid(data, form) runs only when every field passes.
 */
function setupForm(form, rules, onValid) {
  if (!form) return;
  form.noValidate = true;

  const fieldWrap = input => input.closest(".field");

  function errorEl(name) {
    return form.querySelector(`[data-error-for="${name}"]`);
  }

  function validateField(name) {
    const input = form.elements[name];
    if (!input) return true;
    const node = input instanceof RadioNodeList ? input[0] : input;
    const value = input instanceof RadioNodeList ? input.value : input.value;
    let message = "";
    for (const rule of rules[name]) {
      message = rule(value, form, node);
      if (message) break;
    }
    const wrap = fieldWrap(node);
    const err = errorEl(name);
    if (wrap) {
      wrap.classList.toggle("invalid", !!message);
      wrap.classList.toggle("valid", !message && String(value).trim() !== "" && node.type !== "checkbox");
    }
    if (err) err.textContent = message;
    const inputs = input instanceof RadioNodeList ? Array.from(input) : [input];
    inputs.forEach(i => {
      i.setAttribute("aria-invalid", message ? "true" : "false");
      if (err) i.setAttribute("aria-describedby", err.id);
    });
    return !message;
  }

  Object.keys(rules).forEach(name => {
    const input = form.elements[name];
    if (!input) return;
    const inputs = input instanceof RadioNodeList ? Array.from(input) : [input];
    inputs.forEach(i => {
      const evt = i.type === "checkbox" || i.type === "radio" || i.tagName === "SELECT" ? "change" : "blur";
      i.addEventListener(evt, () => validateField(name));
      i.addEventListener("input", () => {
        if (fieldWrap(i)?.classList.contains("invalid")) validateField(name);
      });
    });
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const names = Object.keys(rules);
    const results = names.map(validateField);
    const firstBad = names[results.indexOf(false)];
    if (firstBad) {
      const el = form.elements[firstBad];
      (el instanceof RadioNodeList ? el[0] : el).focus();
      toast("Please correct the highlighted fields.", "error");
      return;
    }
    const data = {};
    new FormData(form).forEach((v, k) => { data[k] = typeof v === "string" ? v.trim() : v; });
    onValid(data, form);
  });

  form.addEventListener("reset", () => {
    setTimeout(() => {
      $$(".field", form).forEach(f => f.classList.remove("invalid", "valid"));
      $$("[data-error-for]", form).forEach(e => (e.textContent = ""));
      $$("[aria-invalid]", form).forEach(i => i.removeAttribute("aria-invalid"));
      $$(".char-count", form).forEach(c => c.dispatchEvent(new Event("refresh")));
    });
  });

  return { validateField };
}

/* Live character counter for <textarea data-max="300"> */
function setupCharCounters(root = document) {
  $$("textarea[data-max]", root).forEach(t => {
    const max = Number(t.dataset.max);
    const out = document.createElement("div");
    out.className = "char-count";
    t.after(out);
    const update = () => {
      out.textContent = `${t.value.length} / ${max}`;
      out.style.color = t.value.length > max ? "var(--danger)" : "";
    };
    t.addEventListener("input", update);
    out.addEventListener("refresh", update);
    update();
  });
}

/* Show / hide password buttons */
function setupPasswordToggles(root = document) {
  $$(".toggle-pass", root).forEach(btn => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
      btn.setAttribute("aria-pressed", String(show));
    });
  });
}

/* Pre-fill student details from the demo session, if signed in */
function prefillFromSession(form) {
  const s = DataAPI.session();
  if (!s || !form) return;
  ["name", "studentId", "email"].forEach(k => {
    if (form.elements[k] && !form.elements[k].value) form.elements[k].value = s[k] || "";
  });
}

/* ---------- Shared card templates ---------- */
function eventCard(ev) {
  const taken = DataAPI.seatsTaken(ev.id);
  const left = Math.max(ev.capacity - taken, 0);
  const done = !isUpcoming(ev);
  const status = done
    ? `<span class="badge neutral">Completed</span>`
    : left === 0 ? `<span class="badge danger">Full</span>` : `<span class="badge on-dark">${relativeDay(ev.date)}</span>`;
  return `
    <article class="card">
      <div class="card-banner ${catClass(ev.category)}">
        <span class="banner-icon" aria-hidden="true">${ev.icon || "📅"}</span>
        ${status}
      </div>
      <div class="card-body">
        <span class="eyebrow">${escapeHTML(ev.category)}</span>
        <h3>${escapeHTML(ev.title)}</h3>
        <ul class="meta">
          <li><span aria-hidden="true">📅</span> <span>${formatDate(ev.date)}</span></li>
          <li><span aria-hidden="true">🕒</span> <span>${formatTime(ev.time)}</span></li>
          <li><span aria-hidden="true">📍</span> <span>${escapeHTML(ev.venue)}</span></li>
          ${done ? "" : `<li><span aria-hidden="true">🎟️</span> <span>${left} of ${ev.capacity} seats left</span></li>`}
        </ul>
        <p>${escapeHTML(ev.description.slice(0, 110))}${ev.description.length > 110 ? "…" : ""}</p>
        <a class="btn btn-secondary btn-sm" href="event-details.html?id=${encodeURIComponent(ev.id)}">View Details<span class="visually-hidden"> for ${escapeHTML(ev.title)}</span></a>
      </div>
    </article>`;
}

function societyCard(s) {
  return `
    <article class="card">
      <div class="card-banner ${catClass(s.category)}">
        <span class="banner-icon" aria-hidden="true">${s.icon || "👥"}</span>
        <span class="badge on-dark">${s.members} members</span>
      </div>
      <div class="card-body">
        <span class="eyebrow">${escapeHTML(s.category)}</span>
        <h3>${escapeHTML(s.name)}</h3>
        <p>${escapeHTML(s.short)}</p>
        <a class="btn btn-secondary btn-sm" href="society-details.html?id=${encodeURIComponent(s.id)}">View Profile<span class="visually-hidden">: ${escapeHTML(s.name)}</span></a>
      </div>
    </article>`;
}

/* ---------- Navigation & header state ---------- */
function setupNav() {
  const toggle = $(".nav-toggle");
  const nav = $(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // Show signed-in demo user in the header
  const session = DataAPI.session();
  const cta = $(".nav-cta");
  const chip = $(".user-chip");
  if (session && cta) {
    cta.textContent = "Logout";
    cta.href = "#logout";
    cta.removeAttribute("aria-current");
    cta.addEventListener("click", e => {
      e.preventDefault();
      DataAPI.logout();
      toast("You have been signed out of the demo.");
      setTimeout(() => (window.location.href = "index.html"), 700);
    });
  }
  if (chip) {
    if (session) {
      chip.textContent = "👤 " + session.name.split(" ")[0];
      chip.hidden = false;
    } else chip.hidden = true;
  }

  const year = $("#footer-year");
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  setupCharCounters();
  setupPasswordToggles();
});
