
/* =========================================
   KAZIMAX KENYA
   COMPLETE WEBSITE FUNCTIONALITY
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // 1. WHATSAPP CONTACT
  const WHATSAPP_NUMBER = "254742592419";


  // 2. AUTOMATIC COPYRIGHT YEAR
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // 3. MOBILE NAVIGATION - THREE-LINE MENU
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  function closeMenu() {
    if (!menuToggle || !mainNav) return;

    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  }

  function openMenu() {
    if (!menuToggle || !mainNav) return;

    mainNav.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");
    menuToggle.textContent = "✕";
  }

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

      const isOpen = mainNav.classList.contains("open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    // Close menu after selecting a navigation link
    mainNav.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {
        closeMenu();
      });

    });

    // Close menu when pressing Escape
    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    // Close menu when clicking outside it
    document.addEventListener("click", function (event) {

      const clickedInsideMenu = mainNav.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
      }

    });

  }


  // 4. REGISTRATION FORM PANELS
  const registrationButtons = document.querySelectorAll("[data-open]");
  const closeButtons = document.querySelectorAll("[data-close]");

  function closeAllRegistrationPanels() {

    document.querySelectorAll(".registration-panel").forEach(function (panel) {
      panel.hidden = true;
    });

  }

  registrationButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const panelId = button.getAttribute("data-open");
      const selectedPanel = document.getElementById(panelId);

      if (!selectedPanel) return;

      const wasAlreadyOpen = !selectedPanel.hidden;

      closeAllRegistrationPanels();

      if (!wasAlreadyOpen) {
        selectedPanel.hidden = false;

        selectedPanel.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });

  closeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const panel = button.closest(".registration-panel");

      if (panel) {
        panel.hidden = true;
      }

    });

  });


  // 5. SEND INFORMATION TO WHATSAPP
  function sendToWhatsApp(message) {

    const whatsappURL =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.location.href = whatsappURL;

  }


  // 6. COLLECT FORM INFORMATION
  function collectFormData(form) {

    const formData = new FormData(form);
    const data = {};

    formData.forEach(function (value, key) {

      data[key] = String(value).trim();

    });

    return data;

  }


  // 7. FORMAT FORM INFORMATION
  function formatMessage(title, data) {

    let message = title + "\n\n";

    Object.keys(data).forEach(function (key) {

      if (data[key]) {

        const formattedKey = key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, function (letter) {
            return letter.toUpperCase();
          });

        message += formattedKey + ": " + data[key] + "\n";

      }

    });

    message += "\nSent through the KaziMax Kenya website.";

    return message;

  }


  // 8. BOOKING FORM
  const bookingForm = document.getElementById("bookingForm");

  if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!bookingForm.reportValidity()) return;

      const data = collectFormData(bookingForm);

      const message = formatMessage(
        "NEW KAZIMAX SERVICE BOOKING REQUEST",
        {
          "Full Name": data.name,
          "Phone Number": data.phone,
          "Service Required": data.service,
          "Job Location": data.location,
          "Preferred Date": data.date,
          "Duration / Quantity": data.duration,
          "Additional Details": data.details
        }
      );

      sendToWhatsApp(message);

    });

  }


  // 9. TRUCK AND MACHINERY OWNER REGISTRATION
  const providerForm = document.getElementById("providerForm");

  if (providerForm) {

    providerForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!providerForm.reportValidity()) return;

      const data = collectFormData(providerForm);

      const message = formatMessage(
        "NEW KAZIMAX TRUCK / MACHINERY OWNER REGISTRATION",
        {
          "Full Name": data.name,
          "Business Name": data.business,
          "Email Address": data.email,
          "Phone Number": data.phone,
          "Equipment / Vehicle": data.equipment,
          "Town of Operation": data.location,
          "Preferred Communication": data.communication,
          "Additional Information": data.details
        }
      );

      sendToWhatsApp(message);

    });

  }


  // 10. KAZIMAX AGENT REGISTRATION
  const workerForm = document.getElementById("workerForm");

  if (workerForm) {

    workerForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!workerForm.reportValidity()) return;

      const data = collectFormData(workerForm);

      const message = formatMessage(
        "NEW KAZIMAX AGENT REGISTRATION",
        {
          "Full Name": data.name,
          "Phone Number": data.phone,
          "County": data.county,
          "Sub-county": data.subcounty,
          "Village / Area": data.location,
          "Age": data.age,
          "Experience / Additional Information": data.details
        }
      );

      sendToWhatsApp(message);

    });

  }


  // 11. WEBSITE LOAD CONFIRMATION
  console.log("KaziMax Kenya website loaded successfully.");

});
