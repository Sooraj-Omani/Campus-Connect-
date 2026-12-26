/* Page 9 – Societies Directory Page | Assigned to: Sufhan Shahid */
document.addEventListener("DOMContentLoaded", () => {
  const all = DataAPI.societies();
  const grid = $("#soc-grid");
  const chips = $("#soc-chips");
  const search = $("#soc-search");
  const sort = $("#soc-sort");
  const count = $("#soc-count");
  let active = getParam("category") || "All";

  const cats = ["All", ...new Set(all.map(s => s.category))];
  chips.innerHTML = cats.map(c =>
    `<button type="button" class="chip" data-cat="${escapeHTML(c)}" aria-pressed="${c === active}">${escapeHTML(c)}</button>`).join("");

  function render() {
    const q = search.value.trim().toLowerCase();
    let list = all.filter(s => (active === "All" || s.category === active) &&
      (!q || (s.name + " " + s.short + " " + s.category + " " + s.activities.join(" ")).toLowerCase().includes(q)));
    list = list.sort(sort.value === "members" ? (a, b) => b.members - a.members
      : sort.value === "newest" ? (a, b) => b.founded - a.founded : (a, b) => a.name.localeCompare(b.name));
    count.textContent = `${list.length} societ${list.length === 1 ? "y" : "ies"}${active !== "All" ? " in " + active : ""}`;
    grid.innerHTML = list.length ? list.map(societyCard).join("")
      : `<div class="empty-state" style="grid-column:1/-1"><div class="big">🔎</div><p>No societies match “${escapeHTML(search.value)}”.</p></div>`;
  }

  chips.addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    active = chip.dataset.cat;
    $$(".chip", chips).forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
    render();
  });
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  $("#soc-clear").addEventListener("click", () => {
    search.value = ""; active = "All"; sort.value = "name";
    $$(".chip", chips).forEach(c => c.setAttribute("aria-pressed", String(c.dataset.cat === "All")));
    render(); search.focus();
  });
  render();
});
