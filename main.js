// Start at Home, even when a previous visit ended at another section.

history.scrollRestoration = "manual";
if (location.hash) history.replaceState(null, "", location.href.split("#")[0]);
window.addEventListener("pageshow", () => window.scrollTo({ top: 0, behavior: "instant" }));

// Keep the demo local. Do not store or transmit visitors' details.
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.querySelector('[role="status"]').textContent =
    "Demo complete. No message was sent. Please contact me on LinkedIn.";
});
