/* Page 14 – Student Dashboard / My Registrations | Assigned to: Sooraj Omani
   Reads demonstration records from this browser's localStorage. */
document.addEventListener("DOMContentLoaded", () => {
  const session = DataAPI.session();

  // Profile summary
  if (session) {
    $("#profile").innerHTML = `
      <div class="brand-mark" style="width:56px;height:56px;font-size:1.3rem" aria-hidden="true">${escapeHTML(session.name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase())}</div>
      <div><h2 class="mb-0">${escapeHTML(session.name)}</h2>
      <p class="text-muted mb-0">${escapeHTML(session.studentId)} · ${escapeHTML(session.email)}${session.program ? " · " + escapeHTML(session.program) : ""}</p></div>`;
  } else {
    $("#guest-note").hidden = false;
  }

  const mineFilter = r => !session || r.studentId === session.studentId;

  function render() {
    const regs = DataAPI.eventRegs().filter(mineFilter).sort((a, b) => b.createdAt - a.createdAt);
    const apps = DataAPI.societyApps().filter(mineFilter).sort((a, b) => b.createdAt - a.createdAt);
    const active = regs.filter(r => r.status !== "Cancelled");
    const upcomingRegs = active.map(r => ({ r, ev: DataAPI.event(r.eventId) }))
      .filter(x => x.ev && isUpcoming(x.ev)).sort((a, b) => a.ev.date.localeCompare(b.ev.date));

    $("#st-events").textContent = upcomingRegs.length;
    $("#st-apps").textContent = apps.length;
    $("#st-pending").textContent = apps.filter(a => a.status === "Pending").length;
    $("#st-next").textContent = upcomingRegs[0] ? relativeDay(upcomingRegs[0].ev.date) : "—";
    $("#st-next-hint").textContent = upcomingRegs[0] ? upcomingRegs[0].ev.title : "No upcoming registrations";

    const statusBadge = s => `<span class="badge ${s === "Confirmed" || s === "Approved" ? "success"
      : s === "Pending" ? "warning" : s === "Completed" ? "neutral" : "danger"}">${s}</span>`;

    $("#reg-body").innerHTML = regs.length ? regs.map(r => {
      const ev = DataAPI.event(r.eventId);
      const past = ev && !isUpcoming(ev);
      return `<tr>
        <td><strong>${ev ? escapeHTML(ev.title) : "Removed event"}</strong><br><span class="small text-muted">${ev ? escapeHTML(ev.venue) : ""}</span></td>
        <td>${ev ? formatDate(ev.date) + "<br><span class='small text-muted'>" + formatTime(ev.time) + "</span>" : "—"}</td>
        <td><code>${escapeHTML(r.ref)}</code></td>
        <td>${statusBadge(past && r.status === "Confirmed" ? "Completed" : r.status)}</td>
        <td>${ev ? `<a class="btn btn-secondary btn-sm" href="event-details.html?id=${ev.id}">View</a>` : ""}
            ${r.status !== "Cancelled" && !past ? `<button class="btn btn-danger btn-sm" data-cancel="${r.id}">Cancel</button>` : ""}</td>
      </tr>`;
    }).join("") : `<tr><td colspan="5" class="text-center text-muted">No event registrations yet. <a href="upcoming-events.html">Browse events</a></td></tr>`;

    $("#app-body").innerHTML = apps.length ? apps.map(a => {
      const s = DataAPI.society(a.societyId);
      return `<tr>
        <td><strong>${s ? escapeHTML(s.name) : "Removed society"}</strong></td>
        <td>${formatDateTime(a.createdAt)}</td>
        <td>${escapeHTML(a.role || "—")}</td>
        <td>${statusBadge(a.status)}</td>
        <td>${s ? `<a class="btn btn-secondary btn-sm" href="society-details.html?id=${s.id}">View</a>` : ""}
            ${a.status === "Pending" ? `<button class="btn btn-danger btn-sm" data-withdraw="${a.id}">Withdraw</button>` : ""}</td>
      </tr>`;
    }).join("") : `<tr><td colspan="5" class="text-center text-muted">No society applications yet. <a href="societies.html">Explore societies</a></td></tr>`;

    // Recommended events the student has not registered for
    const registeredIds = active.map(r => r.eventId);
    const recs = DataAPI.events().filter(e => isUpcoming(e) && !registeredIds.includes(e.id))
      .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
    $("#recommended").innerHTML = recs.map(eventCard).join("");
  }

  document.addEventListener("click", e => {
    const c = e.target.closest("[data-cancel]");
    const w = e.target.closest("[data-withdraw]");
    if (c) {
      const regs = DataAPI.eventRegs();
      const r = regs.find(x => x.id === c.dataset.cancel);
      if (r && window.confirm("Cancel this event registration?")) {
        r.status = "Cancelled";
        DataAPI.saveEventRegs(regs);
        toast("Registration cancelled.");
        render();
      }
    }
    if (w) {
      if (!window.confirm("Withdraw this society application?")) return;
      DataAPI.saveSocietyApps(DataAPI.societyApps().filter(a => a.id !== w.dataset.withdraw));
      toast("Application withdrawn.");
      render();
    }
  });
  render();
});
