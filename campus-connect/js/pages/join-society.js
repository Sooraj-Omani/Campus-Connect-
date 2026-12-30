/* Page 11 – Join a Society Page | Assigned to: Sufhan Shahid
   Applications are saved in this browser's localStorage for demonstration. */
document.addEventListener("DOMContentLoaded", () => {
  const form = $("#join-form");
  const select = form.elements.societyId;
  const info = $("#soc-info");
  const societies = DataAPI.societies().slice().sort((a, b) => a.name.localeCompare(b.name));

  select.innerHTML = `<option value="">— Select a society —</option>` +
    societies.map(s => `<option value="${s.id}">${escapeHTML(s.name)}</option>`).join("");
  const pre = getParam("society");
  if (pre) select.value = pre;
  prefillFromSession(form);

  function showInfo() {
    const s = DataAPI.society(select.value);
    info.innerHTML = s ? `
      <span class="eyebrow">${escapeHTML(s.category)}</span>
      <h3>${s.icon} ${escapeHTML(s.name)}</h3>
      <p class="small">${escapeHTML(s.short)}</p>
      <ul class="info-list">
        <li><span>Meetings</span><span>${escapeHTML(s.meeting)}</span></li>
        <li><span>Criteria</span><span>${escapeHTML(s.criteria)}</span></li>
      </ul>` : `<p class="text-muted mb-0">Select a society to see its meeting times and membership criteria.</p>`;
  }
  select.addEventListener("change", showInfo);
  showInfo();

  setupForm(form, {
    societyId: [Validators.required("Please choose a society.")],
    name: [Validators.required("Enter your full name."), Validators.name()],
    studentId: [Validators.required("Enter your student ID."), Validators.studentId(),
      (v, f) => DataAPI.societyApps().some(a => a.societyId === f.elements.societyId.value && a.studentId === v.trim().toUpperCase())
        ? "You have already applied to this society." : ""],
    email: [Validators.required("Enter your email address."), Validators.email()],
    year: [Validators.required("Select your year of study.")],
    role: [Validators.radio("Choose how you would like to contribute.")],
    reason: [Validators.required("Tell us why you would like to join."), Validators.minLength(20, "Please write at least 20 characters."), Validators.maxLength(500)]
  }, (data) => {
    const s = DataAPI.society(data.societyId);
    const interests = $$("input[name='interests']:checked", form).map(i => i.value);
    const apps = DataAPI.societyApps();
    apps.push({ id: uid("a"), societyId: s.id, name: data.name, studentId: data.studentId.toUpperCase(),
      email: data.email, year: data.year, role: data.role, interests, reason: data.reason,
      createdAt: Date.now(), status: "Pending" });
    DataAPI.saveSocietyApps(apps);
    form.hidden = true;
    const box = $("#join-success");
    box.hidden = false;
    box.innerHTML = `
      <div class="alert success" tabindex="-1" id="join-msg"><strong>Application submitted.</strong>
        Thank you, ${escapeHTML(data.name)}. Your application to <strong>${escapeHTML(s.name)}</strong> is now
        <span class="badge warning">Pending</span>. The society team would normally contact you at ${escapeHTML(data.email)}.</div>
      <p class="small text-muted">Demo only: the application is stored in this browser and no email is sent.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="my-dashboard.html">Track in My Dashboard</a>
        <a class="btn btn-secondary" href="gallery.html">See Student Activities</a>
        <a class="btn btn-secondary" href="join-society.html">Apply to another society</a>
      </div>`;
    $("#join-msg").focus();
    toast("Application saved.", "success");
  });
  form.addEventListener("reset", () => setTimeout(showInfo));
});
