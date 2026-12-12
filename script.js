// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

// Current year in footer
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Quote form: prepares an email draft. Set the real company email before launch.
const BUSINESS_EMAIL = "braztreeservices@gmail.com";
const quoteForm = document.querySelector("#quote-form");
const formNote = document.querySelector("#form-note");

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (BUSINESS_EMAIL.startsWith("REPLACE-")) {
      formNote.textContent = "The form is not connected yet. Please call 774-274-2384. Add the company's real email address in script.js before publishing.";
      return;
    }

    const data = new FormData(quoteForm);
    const subject = encodeURIComponent("Website estimate request - Braz Tree Services");
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nTown: ${data.get("town")}\nService: ${data.get("service")}\n\nProject details:\n${data.get("details")}`
    );
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
    formNote.textContent = "Your email app should open with the request prepared. Please send the email to complete your request.";
  });
}
