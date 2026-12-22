/* Page 15 – Contact Us Page | Assigned to: Sooraj Omani
   Messages are stored in this browser only; nothing is emailed. */
document.addEventListener("DOMContentLoaded", () => {
  const form = $("#contact-form");
  const alertBox = $("#contact-alert");
  prefillFromSession(form);

  const topic = getParam("topic");
  if (topic && [...form.elements.subject.options].some(o => o.value === topic)) form.elements.subject.value = topic;

  setupForm(form, {
    name: [Validators.required("Enter your name."), Validators.name()],
    email: [Validators.required("Enter your email address."), Validators.email()],
    subject: [Validators.required("Choose a subject.")],
    message: [Validators.required("Write your message."), Validators.minLength(15, "Please write at least 15 characters."), Validators.maxLength(600)]
  }, (data) => {
    const msgs = DataAPI.messages();
    const ticket = "MSG-" + String(msgs.length + 1001);
    msgs.push({ id: uid("m"), ticket, ...data, createdAt: Date.now(), status: "New" });
    DataAPI.saveMessages(msgs);
    showAlert(alertBox, "success", `Thank you, <strong>${escapeHTML(data.name)}</strong>. Your message has been recorded
      with reference <strong>${ticket}</strong>. <span class="small">(Demo: saved in this browser only — no email was sent.)</span>`);
    form.reset();
    toast("Message saved.", "success");
  });
});
