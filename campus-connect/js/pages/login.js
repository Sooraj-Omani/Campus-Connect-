/* Page 3 – Student Login Page | Assigned to: Salafa
   Front-end demonstration only: no server authentication.
   Passwords are validated for format but are never stored. */
document.addEventListener("DOMContentLoaded", () => {
  const form = $("#login-form");
  const alertBox = $("#login-alert");

  if (getParam("registered")) {
    showAlert(alertBox, "success", "Registration complete. You can now sign in with your email or student ID.");
  }

  const current = DataAPI.session();
  if (current) {
    showAlert(alertBox, "info", `You are already signed in as <strong>${escapeHTML(current.name)}</strong>.
      <a href="my-dashboard.html">Go to My Dashboard</a>`);
  }

  setupForm(form, {
    identifier: [Validators.required("Enter your email or student ID."),
      (v) => (v && !(/^STD_\d{5}$/i.test(v) || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))
        ? "Enter a valid email or a student ID such as STD_12345." : "")],
    password: [Validators.required("Enter your password."), Validators.minLength(6, "Password must be at least 6 characters.")]
  }, (data) => {
    const id = data.identifier.toLowerCase();
    const isDemo = id === DEMO_STUDENT.email || id === DEMO_STUDENT.studentId.toLowerCase();
    const user = isDemo ? DEMO_STUDENT
      : DataAPI.users().find(u => u.email.toLowerCase() === id || u.studentId.toLowerCase() === id);

    if (!user) {
      showAlert(alertBox, "error", `No demo account found for <strong>${escapeHTML(data.identifier)}</strong>.
        <a href="register.html">Register first</a> or use the demo account shown below.`);
      return;
    }
    const remember = form.elements.remember.checked;
    try { sessionStorage.setItem("cc_alive", "1"); } catch (e) { /* ignore */ }
    DataAPI.setSession({ name: user.name, studentId: user.studentId.toUpperCase(), email: user.email,
      program: user.program, temp: !remember });
    showAlert(alertBox, "success", `Signed in as <strong>${escapeHTML(user.name)}</strong>. Redirecting to your dashboard…`);
    setTimeout(() => (window.location.href = "my-dashboard.html"), 1100);
  });

  $("#fill-demo").addEventListener("click", () => {
    form.elements.identifier.value = DEMO_STUDENT.email;
    form.elements.password.value = "demo1234";
    form.elements.identifier.focus();
  });
});
