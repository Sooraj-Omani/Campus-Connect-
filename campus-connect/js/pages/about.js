// About page: fill in the three numbers
document.addEventListener("DOMContentLoaded", function () {
  $("#about-events").textContent = DataAPI.events().length;
  $("#about-societies").textContent = DataAPI.societies().length;
  $("#about-pages").textContent = 18;
});
