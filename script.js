// Detect when portfolio section is visible
document.addEventListener("DOMContentLoaded", function () {
  const items = document.querySelectorAll(".portfolio-item");

  function checkVisibility() {
    items.forEach(item => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        item.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", checkVisibility);
  checkVisibility(); // run once on load
});
