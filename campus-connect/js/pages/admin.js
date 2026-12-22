/* Page 16 – Admin Dashboard Page | Assigned to: Sooraj Omani
   FRONT-END SAMPLE ONLY: no login protection and no shared records.
   Add/Edit/Delete changes are saved in this browser's localStorage and
   are reflected on the public pages of this browser only. */
document.addEventListener("DOMContentLoaded", () => {
  const modal = $("#admin-modal");
  const modalForm = $("#modal-form");
  const modalTitle = $("#modal-title");
  let editing = null;   // { type, id }

  /* ---------- Tabs ---------- */
  const tabs = $$(".tabs .tab");
  function selectTab(tab) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { const n = tabs[(i + 1) % tabs.length]; selectTab(n); n.focus(); }
      if (e.key === "ArrowLeft") { const n = tabs[(i - 1 + tabs.length) % tabs.length]; selectTab(n); n.focus(); }
    });
  });

  /* ---------- Summary tiles ---------- */
  function renderStats() {
    const regs = DataAPI.eventRegs().filter(r => r.status !== "Cancelled");
    const fb = DataAPI.feedback();
    $("#a-events").textContent = DataAPI.events().length;
    $("#a-events-hint").textContent = DataAPI.events().filter(isUpcoming).length + " upcoming";
    $("#a-societies").textContent = DataAPI.societies().length;
    $("#a-regs").textContent = regs.length + DataAPI.societyApps().length;
    $("#a-regs-hint").textContent = `${regs.length} event · ${DataAPI.societyApps().length} society`;
    $("#a-anns").textContent = DataAPI.announcements().length;
    $("#a-msgs").textContent = DataAPI.messages().length;
    $("#a-rating").textContent = fb.length ? (fb.reduce((t, f) => t + Number(f.rating), 0) / fb.length).toFixed(1) + " ★" : "—";
    $("#a-rating-hint").textContent = `${fb.length} feedback response${fb.length === 1 ? "" : "s"}`;
  }

  /* ---------- Tables ---------- */
  function renderEvents() {
    $("#tbl-events").innerHTML = DataAPI.events().sort((a, b) => a.date.localeCompare(b.date)).map(e => `
      <tr><td><strong>${escapeHTML(e.title)}</strong><br><span class="small text-muted">${escapeHTML(e.organizer)}</span></td>
      <td>${escapeHTML(e.category)}</td><td>${formatDate(e.date)}</td>
      <td>${DataAPI.seatsTaken(e.id)} / ${e.capacity}</td>
      <td>${isUpcoming(e) ? '<span class="badge success">Upcoming</span>' : '<span class="badge neutral">Completed</span>'}</td>
      <td><button class="btn btn-secondary btn-sm" data-edit="event:${e.id}">Edit</button>
          <button class="btn btn-danger btn-sm" data-del="event:${e.id}">Delete</button></td></tr>`).join("");
  }
  function renderSocieties() {
    $("#tbl-societies").innerHTML = DataAPI.societies().map(s => `
      <tr><td><strong>${s.icon} ${escapeHTML(s.name)}</strong></td><td>${escapeHTML(s.category)}</td>
      <td>${s.members}</td><td>${escapeHTML(s.president)}</td>
      <td>${DataAPI.societyApps().filter(a => a.societyId === s.id && a.status === "Pending").length}</td>
      <td><button class="btn btn-secondary btn-sm" data-edit="society:${s.id}">Edit</button>
          <button class="btn btn-danger btn-sm" data-del="society:${s.id}">Delete</button></td></tr>`).join("");
  }
  function renderAnnouncements() {
    $("#tbl-anns").innerHTML = DataAPI.announcements().sort((a, b) => b.date.localeCompare(a.date)).map(a => `
      <tr><td><strong>${escapeHTML(a.title)}</strong></td><td>${escapeHTML(a.category)}</td><td>${formatDate(a.date)}</td>
      <td>${a.pinned ? "📌 Yes" : "No"}</td>
      <td><button class="btn btn-secondary btn-sm" data-edit="announcement:${a.id}">Edit</button>
          <button class="btn btn-danger btn-sm" data-del="announcement:${a.id}">Delete</button></td></tr>`).join("");
  }
  function renderRegistrations() {
    const regs = DataAPI.eventRegs().sort((a, b) => b.createdAt - a.createdAt);
    $("#tbl-regs").innerHTML = regs.length ? regs.map(r => {
      const ev = DataAPI.event(r.eventId);
      return `<tr><td>${escapeHTML(r.name)}<br><span class="small text-muted">${escapeHTML(r.studentId)}</span></td>
        <td>${ev ? escapeHTML(ev.title) : "—"}</td><td><code>${escapeHTML(r.ref)}</code></td>
        <td>${formatDateTime(r.createdAt)}</td>
        <td><span class="badge ${r.status === "Confirmed" ? "success" : "danger"}">${r.status}</span></td></tr>`;
    }).join("") : `<tr><td colspan="5" class="text-center text-muted">No event registrations in this browser yet.</td></tr>`;

    const apps = DataAPI.societyApps().sort((a, b) => b.createdAt - a.createdAt);
    $("#tbl-apps").innerHTML = apps.length ? apps.map(a => {
      const s = DataAPI.society(a.societyId);
      return `<tr><td>${escapeHTML(a.name)}<br><span class="small text-muted">${escapeHTML(a.studentId)} · ${escapeHTML(a.year)}</span></td>
        <td>${s ? escapeHTML(s.name) : "—"}</td><td class="small">${escapeHTML(a.reason)}</td>
        <td><span class="badge ${a.status === "Approved" ? "success" : a.status === "Pending" ? "warning" : "danger"}">${a.status}</span></td>
        <td>${a.status === "Pending" ? `<button class="btn btn-secondary btn-sm" data-app="${a.id}:Approved">Approve</button>
          <button class="btn btn-danger btn-sm" data-app="${a.id}:Rejected">Reject</button>` : ""}</td></tr>`;
    }).join("") : `<tr><td colspan="5" class="text-center text-muted">No society applications in this browser yet.</td></tr>`;
  }
  function renderInbox() {
    const msgs = DataAPI.messages().sort((a, b) => b.createdAt - a.createdAt);
    $("#tbl-msgs").innerHTML = msgs.length ? msgs.map(m => `
      <tr><td><code>${m.ticket}</code></td><td>${escapeHTML(m.name)}<br><span class="small text-muted">${escapeHTML(m.email)}</span></td>
      <td>${escapeHTML(m.subject)}</td><td class="small">${escapeHTML(m.message)}</td><td>${formatDateTime(m.createdAt)}</td></tr>`).join("")
      : `<tr><td colspan="5" class="text-center text-muted">No contact messages yet.</td></tr>`;
    const fb = DataAPI.feedback().sort((a, b) => b.createdAt - a.createdAt);
    $("#tbl-fb").innerHTML = fb.length ? fb.map(f => `
      <tr><td>${"★".repeat(f.rating)}${"☆".repeat(5 - f.rating)}</td><td>${escapeHTML(f.category)}</td>
      <td class="small">${escapeHTML(f.comments)}</td><td>${escapeHTML(f.name || "Anonymous")}</td><td>${formatDateTime(f.createdAt)}</td></tr>`).join("")
      : `<tr><td colspan="5" class="text-center text-muted">No feedback yet.</td></tr>`;
  }
  function renderAll() {
    renderStats(); renderEvents(); renderSocieties(); renderAnnouncements(); renderRegistrations(); renderInbox();
  }

  /* ---------- Modal form (Add / Edit) ---------- */
  const SCHEMAS = {
    event: {
      label: "Event",
      fields: [
        ["title", "Title", "text", true, "full"], ["category", "Category", ["Technology", "Academic", "Career", "Sports", "Cultural", "Community"], true],
        ["icon", "Icon (emoji)", "text", false], ["date", "Date", "date", true], ["time", "Start time", "time", true],
        ["endTime", "End time", "time", false], ["venue", "Venue", "text", true], ["capacity", "Capacity", "number", true],
        ["organizer", "Organiser", "text", true, "full"], ["description", "Description", "textarea", true, "full"]
      ],
      list: () => DataAPI.events(), save: l => DataAPI.saveEvents(l), prefix: "ev"
    },
    society: {
      label: "Society",
      fields: [
        ["name", "Name", "text", true, "full"], ["category", "Category", ["Technology", "Sports", "Arts", "Literary", "Business", "Community"], true],
        ["icon", "Icon (emoji)", "text", false], ["members", "Members", "number", true], ["president", "President", "text", true],
        ["short", "Short description", "text", true, "full"], ["meeting", "Meeting time & place", "text", true, "full"]
      ],
      list: () => DataAPI.societies(), save: l => DataAPI.saveSocieties(l), prefix: "soc-"
    },
    announcement: {
      label: "Announcement",
      fields: [
        ["title", "Title", "text", true, "full"], ["category", "Category", ["Academic", "Event", "Society", "General"], true],
        ["date", "Date", "date", true], ["body", "Message", "textarea", true, "full"], ["pinned", "Pin to top", "checkbox", false, "full"]
      ],
      list: () => DataAPI.announcements(), save: l => DataAPI.saveAnnouncements(l), prefix: "an"
    }
  };

  function openModal(type, id) {
    const schema = SCHEMAS[type];
    const item = id ? schema.list().find(x => x.id === id) : null;
    editing = { type, id };
    modalTitle.textContent = (item ? "Edit " : "Add ") + schema.label;
    $("#modal-fields").innerHTML = schema.fields.map(([name, label, kind, req, span]) => {
      const val = item ? item[name] ?? "" : (name === "date" ? new Date().toISOString().slice(0, 10) : "");
      let control;
      if (Array.isArray(kind)) control = `<select id="m-${name}" name="${name}">${kind.map(o => `<option ${o === val ? "selected" : ""}>${o}</option>`).join("")}</select>`;
      else if (kind === "textarea") control = `<textarea id="m-${name}" name="${name}" rows="4">${escapeHTML(val)}</textarea>`;
      else if (kind === "checkbox") return `<div class="field full"><label class="check"><input type="checkbox" name="${name}" ${val ? "checked" : ""}> ${label}</label></div>`;
      else control = `<input id="m-${name}" name="${name}" type="${kind}" value="${escapeHTML(/^\d{2}:\d{2}$/.test(val) || kind !== "time" ? val : "")}" ${kind === "number" ? 'min="1"' : ""}>`;
      return `<div class="field ${span || ""}"><label for="m-${name}">${label}${req ? ' <span class="req">*</span>' : ""}</label>
        ${control}<div class="error" id="m-${name}-err" data-error-for="${name}"></div></div>`;
    }).join("");
    modal.hidden = false;
    $("input, select, textarea", modalForm).focus();
  }
  function closeModal() { modal.hidden = true; editing = null; }

  modalForm.addEventListener("submit", e => {
    e.preventDefault();
    const schema = SCHEMAS[editing.type];
    let ok = true;
    schema.fields.forEach(([name, , kind, req]) => {
      const input = modalForm.elements[name];
      const err = $(`[data-error-for="${name}"]`, modalForm);
      let msg = "";
      if (req && kind !== "checkbox" && !String(input.value).trim()) msg = "Required.";
      else if (kind === "number" && input.value && Number(input.value) < 1) msg = "Must be at least 1.";
      if (err) err.textContent = msg;
      input.closest(".field").classList.toggle("invalid", !!msg);
      if (msg && ok) { ok = false; input.focus(); }
    });
    if (!ok) return;

    const list = schema.list();
    const values = {};
    schema.fields.forEach(([name, , kind]) => {
      const input = modalForm.elements[name];
      values[name] = kind === "checkbox" ? input.checked : kind === "number" ? Number(input.value) : input.value.trim();
    });
    if (editing.id) {
      Object.assign(list.find(x => x.id === editing.id), values);
      toast(`${schema.label} updated.`, "success");
    } else {
      const base = { id: uid(schema.prefix) };
      if (editing.type === "event") Object.assign(base, { requirements: ["Open to all students"], contact: "admin@campusconnect.demo", featured: false, societyId: "" });
      if (editing.type === "society") Object.assign(base, { founded: new Date().getFullYear(), purpose: values.short, activities: ["Regular meetings"], criteria: "Open to all students.", contact: "admin@campusconnect.demo" });
      if (editing.type === "announcement") base.link = null;
      if (editing.type === "event" && !values.icon) values.icon = "📅";
      if (editing.type === "society" && !values.icon) values.icon = "👥";
      list.push({ ...base, ...values });
      toast(`${schema.label} added.`, "success");
    }
    schema.save(list);
    closeModal();
    renderAll();
  });

  /* ---------- Button actions ---------- */
  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    const edit = e.target.closest("[data-edit]");
    const del = e.target.closest("[data-del]");
    const app = e.target.closest("[data-app]");
    if (add) openModal(add.dataset.add);
    if (edit) { const [t, id] = edit.dataset.edit.split(":"); openModal(t, id); }
    if (del) {
      const [t, id] = del.dataset.del.split(":");
      const schema = SCHEMAS[t];
      const item = schema.list().find(x => x.id === id);
      if (item && window.confirm(`Delete "${item.title || item.name}"? This only affects this browser.`)) {
        schema.save(schema.list().filter(x => x.id !== id));
        toast(`${schema.label} deleted.`);
        renderAll();
      }
    }
    if (app) {
      const [id, status] = app.dataset.app.split(":");
      const apps = DataAPI.societyApps();
      apps.find(a => a.id === id).status = status;
      DataAPI.saveSocietyApps(apps);
      toast(`Application ${status.toLowerCase()}.`);
      renderAll();
    }
  });
  $$("[data-close]").forEach(b => b.addEventListener("click", closeModal));
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  $("#reset-data").addEventListener("click", () => {
    if (window.confirm("Reset ALL demo data in this browser (content edits, registrations, applications, messages, feedback and login)?")) {
      Store.clearAll();
      toast("Demo data reset to defaults.", "success");
      renderAll();
    }
  });

  renderAll();
});
