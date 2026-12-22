// Home page: show upcoming events, popular societies and the latest news
document.addEventListener("DOMContentLoaded", function () {
  // 1. Get upcoming events, nearest date first
  const events = DataAPI.events().filter(isUpcoming);
  events.sort((a, b) => a.date.localeCompare(b.date));

  // 2. Show 3 featured events (or the next 3 if none are featured)
  let featured = events.filter(event => event.featured);
  if (featured.length === 0) featured = events;
  $("#featured-events").innerHTML = featured.slice(0, 3).map(eventCard).join("")
    || '<div class="empty-state">No upcoming events right now.</div>';

  // 3. Show the 4 biggest societies
  const societies = DataAPI.societies();
  const biggest = societies.slice().sort((a, b) => b.members - a.members).slice(0, 4);
  $("#featured-societies").innerHTML = biggest.map(societyCard).join("");

  // 4. "Happening next" box
  $("#next-up").innerHTML = events.slice(0, 3).map(event => `
    <li>
      <a href="event-details.html?id=${event.id}">${escapeHTML(event.title)}</a>
      <small>${formatDate(event.date)} · ${escapeHTML(event.venue)}</small>
    </li>`).join("") || "<li><small>No upcoming events.</small></li>";

  // 5. Numbers
  let members = 0;
  for (const society of societies) members += society.members;
  $("#stat-events").textContent = events.length;
  $("#stat-societies").textContent = societies.length;
  $("#stat-members").textContent = members;

  // 6. Latest announcement
  const latest = DataAPI.announcements().slice().sort((a, b) => b.date.localeCompare(a.date))[0];
  if (latest) {
    $("#latest-ann").innerHTML = `<strong>Latest:</strong> ${escapeHTML(latest.title)} —
      <a href="announcements.html">All announcements</a>`;
  }

  // 7. Greet a logged-in student by first name
  const user = DataAPI.session();
  if (user) $("#welcome-name").textContent = "Welcome back, " + user.name.split(" ")[0] + "!";
});
