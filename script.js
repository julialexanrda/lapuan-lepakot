const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card-list .card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Päivitä aktiivinen nappi
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    // Näytä tai piilota kortit
    cards.forEach((card) => {
      if (filter === "all" || card.dataset.team === filter) {
        card.style.display = ""; // palauttaa normaalin näkyvyyden
      } else {
        card.style.display = "none";
      }
    });
  });
});