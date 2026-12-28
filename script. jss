/* =========================================
   KAZIMAX KENYA
   Website functionality
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const WHATSAPP_NUMBER = "254742592419";

  // 1. COPYRIGHT YEAR
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. OPEN REGISTRATION FORMS
  document.querySelectorAll("[data-open]").forEach(function (button) {

    button.addEventListener("click", function () {

      const panelId = button.dataset.open;

      document.querySelectorAll(".registration-panel").forEach(
        function (panel) {
          panel.hidden = true;
        }
      );

      // Use the exact panel ID from the HTML.
      const panel = document.getElementById(panelId);

      if (panel) {
        panel.hidden = false;

        panel.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });

  // 4. CLOSE REGISTRATION FORMS
  document.querySelectorAll("[data-close]").forEach(function (button) {

    button.addEventListener("click", function () {

      const panel = button.closest(".registration-panel");

      if (panel) {
        panel.hidden = true;
      }

    });

  });

  // 5. WHATSAPP FUNCTION
  function sendToWhatsApp(message) {

    const url =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.location.href = url;

  }

  // 6. COLLECT FORM DATA
  function collectFormData(form) {

    const formData = new FormData(form);
    const data = {};

    formData.forEach(function (value, key) {
      data[key] = String(value).trim();
    });

    return data;
  }

  // 7. CUSTOMER BOOKING
  const bookingForm = document.getElementById("bookingForm");

  if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!bookingForm.reportValidity()) return;

      const data = collectFormData(bookingForm);

      const message = `
*KAZIMAX KENYA - CUSTOMER BOOKING REQUEST*

Customer name: ${data.name}
Phone number: ${data.phone}

Service required: ${data.service}
Job location: ${data.location}
Preferred date: ${data.date || "Not specified"}
Duration / quantity: ${data.duration || "Not specified"}

Additional job details:
${data.details || "None provided"}

Please assist with this booking request.

*Book and get your job done.*
      `.trim();

      sendToWhatsApp(message);

    });

  }

  // 8. TRUCK AND MACHINERY OWNER REGISTRATION
  const providerForm = document.getElementById("providerForm");

  if (providerForm) {

    providerForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!providerForm.reportValidity()) return;

      const data = collectFormData(providerForm);

      const message = `
*KAZIMAX KENYA - TRUCK / MACHINERY OWNER REGISTRATION*

Full name: ${data.name}
Business name: ${data.business || "Not provided"}
Email: ${data.email || "Not provided"}
Phone number: ${data.phone}

Equipment type: ${data.equipment}
Town of operation: ${data.location}
Preferred communication: ${data.communication || "Not specified"}

Additional information:
${data.details || "None provided"}

I would like to register as a KaziMax truck/machinery owner.

Please contact me for follow-up.
      `.trim();

      sendToWhatsApp(message);

    });

  }

  // 9. AGENT REGISTRATION
  const workerForm = document.getElementById("workerForm");

  if (workerForm) {

    workerForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!workerForm.reportValidity()) return;

      const data = collectFormData(workerForm);

      const message = `
*KAZIMAX KENYA - AGENT REGISTRATION*

Full name: ${data.name}
Phone number: ${data.phone}

County: ${data.county}
Sub-county: ${data.subcounty}
Village / Area: ${data.location}
Age: ${data.age}

Experience / additional information:
${data.details || "None provided"}

I am interested in becoming a KaziMax agent.

Please contact me for further information.

*Book and get your job done.*
      `.trim();

      sendToWhatsApp(message);

    });

  }

  console.log("KaziMax Kenya scripts loaded successfully.");

});// KaziMax mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
