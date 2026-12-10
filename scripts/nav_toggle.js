document.querySelectorAll(".navbar").forEach((navbar) => {
  const toggle = navbar.querySelector(".navbar-toggle");

  toggle.addEventListener("click", () => {
    const isExpanded = navbar.classList.toggle("is-expanded");
    toggle.setAttribute("aria-expanded", String(isExpanded));
  });
});
