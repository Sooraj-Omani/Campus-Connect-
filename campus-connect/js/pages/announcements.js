// Announcements page: list, filter, search and "mark as read"
document.addEventListener("DOMContentLoaded", function () {
  let category = "All"; // the selected filter button

  const getReadIds = () => Store.get("read_announcements", []);

  // Build the HTML for one announcement
  function card(a, isRead) {
    return `
      <article class="announcement ${a.category.toLowerCase()} ${a.pinned ? "pinned" : ""}" data-id="${a.id}">
        <div class="top">
          <div>
            <span class="badge neutral">${escapeHTML(a.category)}</span>
            ${a.pinned ? '<span class="badge warning">📌 Pinned</span>' : ""}
            ${isRead ? "" : '<span class="badge">New</span>'}
          </div>
          <time datetime="${a.date}">${formatDate(a.date)}</time>
        </div>
        <h3>${escapeHTML(a.title)}</h3>
        <p>${escapeHTML(a.body)}</p>
        <div class="btn-row mt-0">
          ${a.link ? `<a class="btn btn-secondary btn-sm" href="${escapeHTML(a.link.href)}">${escapeHTML(a.link.text)} →</a>` : ""}
          ${isRead ? "" : '<button type="button" class="btn btn-sm btn-secondary mark-read">Mark as read</button>'}
        </div>
      </article>`;
  }

  // Draw the list again after any change
  function showList() {
    const all = DataAPI.announcements();
    const read = getReadIds();
    const words = $("#ann-search").value.trim().toLowerCase();
    const oldestFirst = $("#ann-sort").value === "oldest";

    const items = all.filter(a =>
      (category === "All" || a.category === category) &&
      (a.title + " " + a.body).toLowerCase().includes(words));

    // Pinned first, then by date
    items.sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return oldestFirst ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
    });

    const unread = all.filter(a => !read.includes(a.id)).length;
    $("#unread-count").textContent = unread ? unread + " unread" : "All caught up";
    $("#unread-count").className = unread ? "badge" : "badge success";

    $("#ann-list").innerHTML = items.map(a => card(a, read.includes(a.id))).join("")
      || '<div class="empty-state"><div class="big">📭</div><p>No announcements found.</p></div>';
  }

  // Create the filter buttons
  const names = ["All", ...new Set(DataAPI.announcements().map(a => a.category))];
  $("#ann-chips").innerHTML = names.map(n =>
    `<button type="button" class="chip" data-cat="${escapeHTML(n)}" aria-pressed="${n === "All"}">${escapeHTML(n)}</button>`).join("");

  // Button clicks
  $("#ann-chips").addEventListener("click", function (e) {
    const clicked = e.target.closest(".chip");
    if (!clicked) return;
    category = clicked.dataset.cat;
    $$(".chip").forEach(chip => chip.setAttribute("aria-pressed", chip === clicked));
    showList();
  });
  $("#ann-list").addEventListener("click", function (e) {
    if (!e.target.closest(".mark-read")) return;
    const id = e.target.closest(".announcement").dataset.id;
    Store.set("read_announcements", [...getReadIds(), id]);
    showList();
  });
  $("#mark-all").addEventListener("click", function () {
    Store.set("read_announcements", DataAPI.announcements().map(a => a.id));
    showList();
    toast("All announcements marked as read.");
  });
  $("#ann-search").addEventListener("input", showList);
  $("#ann-sort").addEventListener("change", showList);

  showList();
});
