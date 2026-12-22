/* Page 4 – Student Registration Page | Assigned to: Salafa
   Front-end demonstration only: no secure account is created and
   the password is NOT saved anywhere. */
document.addEventListener("DOMContentLoaded", () => {
  const form = $("#register-form");
  const alertBox = $("#register-alert");
  const bar = $("#strength-bar");
  const label = $("#strength-label");

  form.elements.password.addEventListener("input", e => {
    const v = e.target.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const levels = [["0%", "var(--danger)", ""], ["25%", "var(--danger)", "Weak"], ["50%", "#d99a00", "Fair"],
      ["75%", "var(--accent)", "Good"], ["100%", "var(--success)", "Strong"]];
    const [w, c, t] = levels[v ? Math.max(score, 1) : 0];
    bar.style.width = w; bar.style.background = c; label.textContent = t ? `Strength: ${t}` : "";
  });

  setupForm(form, {
    name: [Validators.required("Enter your full name."), Validators.name()],
    studentId: [Validators.required("Enter your student ID."), Validators.studentId(),
      v => DataAPI.users().some(u => u.studentId.toUpperCase() === v.trim().toUpperCase()) ? "This student ID is already registered in this browser." : ""],
    email: [Validators.required("Enter your email address."), Validators.email(),
      v => DataAPI.users().some(u => u.email.toLowerCase() === v.trim().toLowerCase()) ? "This email is already registered in this browser." : ""],
    program: [Validators.required("Select your programme.")],
    password: [Validators.required("Create a password."), Validators.password()],
    confirm: [Validators.required("Re-enter your password."), Validators.matches("password")],
    terms: [Validators.checked("You must accept the demonstration terms.")]
  }, (data) => {
    const users = DataAPI.users();
    users.push({ name: data.name, studentId: data.studentId.toUpperCase(), email: data.email,
      program: data.program, createdAt: Date.now() });   // password intentionally not stored
    DataAPI.saveUsers(users);
    showAlert(alertBox, "success", `Thank you, <strong>${escapeHTML(data.name)}</strong>. Your demo profile has been created.
      Redirecting to the login page…`);
    form.reset();
    bar.style.width = "0"; label.textContent = "";
    setTimeout(() => (window.location.href = "login.html?registered=1"), 1500);
  });
});
