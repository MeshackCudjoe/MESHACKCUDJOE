/* ============================================================
   contact.js — Form Handling
   ============================================================ */

(function () {
  "use strict";

  const form = document.getElementById("contact-form");
  const success = document.getElementById("form-success");

  form?.addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = form.querySelector(".form-submit");
    btn.textContent = "Sending…";
    btn.disabled = true;

    // Simulate async send (replace with real endpoint/EmailJS)
    setTimeout(() => {
      form.reset();
      btn.textContent = "Send Message";
      btn.disabled = false;
      if (success) success.classList.add("show");
      setTimeout(() => success?.classList.remove("show"), 5000);
    }, 1500);
  });
})();
