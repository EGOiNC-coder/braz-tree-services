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

// Quote form: sends submissions to the company email through FormSubmit.
const BUSINESS_EMAIL = "braztreeservices@gmail.com";
const quoteForm = document.querySelector("#quote-form");
const formNote = document.querySelector("#form-note");

if (quoteForm) {
  quoteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;

    const submitButton = quoteForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    formNote.textContent = "Sending your request...";

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${BUSINESS_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(Object.fromEntries(new FormData(quoteForm)))
      });
      const result = await response.json();
      if (!response.ok || result.success === "false" || result.success === false) {
        throw new Error(result.message || "Submission failed");
      }
      quoteForm.reset();
      formNote.textContent = "Thank you! Your estimate request has been sent to Braz Tree Services. We will contact you soon.";
    } catch (error) {
      formNote.textContent = "We couldn't send your request right now. Please call 774-274-2384 or try again in a moment.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  });
}
