/* Page 12 – Student Activities and Gallery Page | Assigned to: Sufhan Shahid */
document.addEventListener("DOMContentLoaded", () => {
  const grid = $("#gallery-grid");
  const chips = $("#gallery-chips");
  const box = $("#lightbox");
  const boxImg = $("#lb-img");
  const boxCap = $("#lb-caption");
  let active = "All";
  let visible = GALLERY.slice();
  let index = 0;
  let lastFocus = null;

  const cats = ["All", ...new Set(GALLERY.map(g => g.category))];
  chips.innerHTML = cats.map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === "All"}">${c}</button>`).join("");

  function render() {
    visible = GALLERY.filter(g => active === "All" || g.category === active);
    grid.innerHTML = visible.map((g, i) => `
      <button type="button" class="gallery-item" data-index="${i}" aria-label="Open image: ${escapeHTML(g.title)}">
        <figure>
          <img src="${g.src}" alt="${escapeHTML(g.caption)}" loading="lazy" width="800" height="600">
          <figcaption><strong>${escapeHTML(g.title)}</strong><span>${escapeHTML(g.category)}</span></figcaption>
        </figure>
      </button>`).join("");
  }

  function open(i) {
    index = (i + visible.length) % visible.length;
    const g = visible[index];
    boxImg.src = g.src;
    boxImg.alt = g.caption;
    boxCap.innerHTML = `<strong>${escapeHTML(g.title)}</strong> — ${escapeHTML(g.caption)} <span class="small">(${index + 1} / ${visible.length})</span>`;
    if (box.hidden) lastFocus = document.activeElement;
    box.hidden = false;
    document.body.style.overflow = "hidden";
    $(".lb-close", box).focus();
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  chips.addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    active = chip.dataset.cat;
    $$(".chip", chips).forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
    render();
  });
  grid.addEventListener("click", e => {
    const item = e.target.closest(".gallery-item");
    if (item) open(Number(item.dataset.index));
  });
  $(".lb-close", box).addEventListener("click", close);
  $(".lb-prev", box).addEventListener("click", () => open(index - 1));
  $(".lb-next", box).addEventListener("click", () => open(index + 1));
  box.addEventListener("click", e => { if (e.target === box) close(); });
  document.addEventListener("keydown", e => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") open(index - 1);
    if (e.key === "ArrowRight") open(index + 1);
  });
  render();

  // Activity counts per society category
  const counts = {};
  DataAPI.societies().forEach(s => (counts[s.category] = (counts[s.category] || 0) + s.activities.length));
  $("#activity-count").textContent = Object.values(counts).reduce((a, b) => a + b, 0);
});
