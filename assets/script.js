const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const rfqForm = document.querySelector(".rfq-form");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (rfqForm) {
  rfqForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = rfqForm.querySelector("button[type='submit']");
    if (!button) return;

    const originalText = button.textContent;
    button.textContent = "RFQ captured for demo";
    button.setAttribute("disabled", "true");

    window.setTimeout(() => {
      button.textContent = originalText;
      button.removeAttribute("disabled");
    }, 2400);
  });
}
