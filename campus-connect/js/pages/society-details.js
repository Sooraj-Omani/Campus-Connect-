/* Page 10 – Society Details Page | Assigned to: Sufhan Shahid */
document.addEventListener("DOMContentLoaded", () => {
  const s = DataAPI.society(getParam("id") || DataAPI.societies()[0].id);
  const root = $("#society-root");
  if (!s) {
    $("#crumb-title").textContent = "Not found";
    root.innerHTML = `<div class="empty-state"><div class="big">🤔</div><h2>Society not found</h2>
      <a class="btn btn-primary" href="societies.html">Back to Societies</a></div>`;
    return;
  }
  document.title = s.name + " | Campus Connect";
  $("#crumb-title").textContent = s.name;
  $("#page-title").textContent = s.name;
  $("#page-sub").textContent = s.short;

  const events = DataAPI.events().filter(e => e.societyId === s.id).sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = events.filter(isUpcoming);
  const session = DataAPI.session();
  const applied = session && DataAPI.societyApps().some(a => a.societyId === s.id && a.studentId === session.studentId);

  root.innerHTML = `
    <div class="split">
      <div>
        <div class="card-banner lg ${catClass(s.category)}">
          <span class="banner-icon" aria-hidden="true">${s.icon}</span>
          <span class="badge on-dark">${escapeHTML(s.category)}</span>
        </div>
        <div class="tabs mt-1" role="tablist" aria-label="Society information">
          <button class="tab" role="tab" id="t-about" aria-controls="p-about" aria-selected="true">About</button>
          <button class="tab" role="tab" id="t-acts" aria-controls="p-acts" aria-selected="false" tabindex="-1">Activities</button>
          <button class="tab" role="tab" id="t-events" aria-controls="p-events" aria-selected="false" tabindex="-1">Events (${events.length})</button>
        </div>
        <div class="tab-panel prose" role="tabpanel" id="p-about" aria-labelledby="t-about">
          <h2>Purpose</h2><p>${escapeHTML(s.purpose)}</p>
          <h2>Membership criteria</h2><p>${escapeHTML(s.criteria)}</p>
        </div>
        <div class="tab-panel prose" role="tabpanel" id="p-acts" aria-labelledby="t-acts" hidden>
          <h2>What we do</h2>
          <ul class="timeline">${s.activities.map(a => `<li>${escapeHTML(a)}</li>`).join("")}</ul>
        </div>
        <div class="tab-panel" role="tabpanel" id="p-events" aria-labelledby="t-events" hidden>
          ${events.length ? `<div class="grid grid-2">${events.map(eventCard).join("")}</div>`
            : `<div class="empty-state">No events listed for this society yet.</div>`}
        </div>
        <div class="btn-row">
          ${applied ? `<a class="btn btn-primary" href="my-dashboard.html">✓ Application submitted</a>`
            : `<a class="btn btn-primary" href="join-society.html?society=${s.id}">Apply to Join</a>`}
          <a class="btn btn-secondary" href="societies.html">← All Societies</a>
        </div>
      </div>
      <aside>
        <div class="side-card">
          <h3>At a glance</h3>
          <ul class="info-list">
            <li><span>Members</span><span>${s.members}</span></li>
            <li><span>Founded</span><span>${s.founded}</span></li>
            <li><span>President</span><span>${escapeHTML(s.president)}</span></li>
            <li><span>Upcoming events</span><span>${upcoming.length}</span></li>
          </ul>
        </div>
        <div class="side-card">
          <h3>Meetings</h3>
          <p class="small mb-0">${escapeHTML(s.meeting)}</p>
        </div>
        <div class="side-card">
          <h3>Contact</h3>
          <p class="small mb-0"><a href="mailto:${escapeHTML(s.contact)}">${escapeHTML(s.contact)}</a></p>
        </div>
      </aside>
    </div>`;

  // Accessible tabs (click + arrow keys)
  const tabs = $$(".tab", root);
  function select(tab) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") select(tabs[(i + 1) % tabs.length]);
      if (e.key === "ArrowLeft") select(tabs[(i - 1 + tabs.length) % tabs.length]);
    });
  });

  const others = DataAPI.societies().filter(o => o.category === s.category && o.id !== s.id).slice(0, 3);
  $("#similar").innerHTML = others.length ? others.map(societyCard).join("")
    : `<p class="text-muted">No other ${escapeHTML(s.category.toLowerCase())} societies yet.</p>`;
});
