
/* =========================================
   KAZIMAX KENYA
   WEBSITE FUNCTIONALITY
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

  "use strict";

  const WHATSAPP_NUMBER = "254742592419";

  // =========================================
  // 1. COPYRIGHT YEAR
  // =========================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // =========================================
  // 2. MOBILE NAVIGATION MENU
  // =========================================

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

      const isOpen = mainNav.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    // Close menu after selecting a navigation link

    mainNav.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        mainNav.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

      });

    });

  }


  // =========================================
  // 3. REGISTRATION PANELS
  // =========================================

  const openButtons = document.querySelectorAll("[data-open]");
  const closeButtons = document.querySelectorAll("[data-close]");

  function closeAllPanels() {

    document.querySelectorAll(".registration-panel").forEach(function (panel) {
      panel.classList.remove("active");
    });

  }

  openButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const panelId = button.getAttribute("data-open");
      const panel = document.getElementById(panelId);

      if (!panel) return;

      closeAllPanels();

      panel.classList.add("active");

      panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });

  closeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const panel = button.closest(".registration-panel");

      if (panel) {
        panel.classList.remove("active");
      }

    });

  });


  // =========================================
  // 4. WHATSAPP MESSAGE FUNCTION
  // =========================================

  function sendWhatsAppMessage(message) {

    const encodedMessage = encodeURIComponent(message);

    const whatsappURL =
      "https://wa.me/" + WHATSAPP_NUMBER +
      "?text=" + encodedMessage;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

  }


  // =========================================
  // 5. BOOKING FORM
  // =========================================

  const bookingForm = document.getElementById("bookingForm");

  const bookingService = document.getElementById("bookingService");
  const bookingDetails = document.getElementById("bookingDetails");
  const bookingDuration = document.getElementById("bookingDuration");

  // Service-specific instructions

  const serviceInstructions = {

    "Tipper Trucks":
      "Please include material required, quantity, loading location and delivery destination.",

    "Excavators":
      "Please describe the type of work, site location and expected duration.",

    "Bulldozers":
      "Please describe the work required, site location and expected duration.",

    "Tractors and Farm Equipment":
      "Please describe the farm work required, farm location, acreage and preferred date.",

    "Murram":
      "Please include the quantity required, site location and delivery requirements.",

    "Sand and Ballast":
      "Please specify the material, quantity, loading location and delivery destination.",

    "Water Bowser":
      "Please include the amount of water required, delivery location and intended use.",

    "Logistics and Relocation":
      "Please include pickup location, destination, type and size of goods to be transported."

  };

  if (bookingService && bookingDetails) {

    bookingService.addEventListener("change", function () {

      const selectedService = bookingService.value;

      bookingDetails.placeholder =
        serviceInstructions[selectedService] ||
        "Provide details about the service you need.";

      if (bookingDuration) {

        if (selectedService === "Tipper Trucks") {
          bookingDuration.placeholder = "e.g. 10 tonnes or 5 trips";
        }

        else if (selectedService === "Murram") {
          bookingDuration.placeholder = "e.g. 10 tonnes or 2 truckloads";
        }

        else if (selectedService === "Sand and Ballast") {
          bookingDuration.placeholder = "e.g. 5 tonnes or 3 trips";
        }

        else if (
          selectedService === "Excavators" ||
          selectedService === "Bulldozers"
        ) {
          bookingDuration.placeholder = "e.g. 2 days or 8 hours";
        }

        else if (selectedService === "Logistics and Relocation") {
          bookingDuration.placeholder = "e.g. Small, medium or large load";
        }

        else {
          bookingDuration.placeholder = "Enter quantity or expected duration";
        }

      }

    });

  }


  if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }

      const formData = new FormData(bookingForm);

      const name = formData.get("name") || "";
      const phone = formData.get("phone") || "";
      const service = formData.get("service") || "";
      const location = formData.get("location") || "";
      const date = formData.get("date") || "";
      const duration = formData.get("duration") || "";
      const details = formData.get("details") || "";

      const message =
        "KAZIMAX KENYA - NEW SERVICE BOOKING\n\n" +

        "Customer Name: " + name + "\n" +
        "Phone Number: " + phone + "\n" +
        "Service Required: " + service + "\n" +
        "Job Location: " + location + "\n" +
        "Preferred Date: " + date + "\n" +
        "Quantity / Duration: " + (duration || "Not specified") + "\n\n" +

        "JOB DETAILS:\n" +
        (details || "No additional details provided.") +

        "\n\nSent through the KaziMax Kenya website.";

      sendWhatsAppMessage(message);

    });

  }


  // =========================================
  // 6. TRUCK OWNER REGISTRATION
  // =========================================

  const providerForm = document.getElementById("providerForm");

  if (providerForm) {

    providerForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!providerForm.checkValidity()) {
        providerForm.reportValidity();
        return;
      }

      const formData = new FormData(providerForm);

      const name = formData.get("name") || "";
      const business = formData.get("business") || "";
      const email = formData.get("email") || "";
      const phone = formData.get("phone") || "";
      const equipment = formData.get("equipment") || "";
      const location = formData.get("location") || "";
      const communication = formData.get("communication") || "";
      const details = formData.get("details") || "";

      const message =
        "KAZIMAX KENYA - TRUCK OWNER REGISTRATION\n\n" +

        "Full Name: " + name + "\n" +
        "Business Name: " + (business || "Not provided") + "\n" +
        "Email: " + (email || "Not provided") + "\n" +
        "Phone Number: " + phone + "\n" +
        "Equipment Owned: " + equipment + "\n" +
        "Town of Operation: " + location + "\n" +
        "Preferred Communication: " + communication + "\n\n" +

        "Additional Information:\n" +
        (details || "None") +

        "\n\nSent through the KaziMax Kenya website.";

      sendWhatsAppMessage(message);

    });

  }


  // =========================================
  // 7. AGENT REGISTRATION
  // =========================================

  const workerForm = document.getElementById("workerForm");

  if (workerForm) {

    workerForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!workerForm.checkValidity()) {
        workerForm.reportValidity();
        return;
      }

      const formData = new FormData(workerForm);

      const name = formData.get("name") || "";
      const phone = formData.get("phone") || "";
      const whatsapp = formData.get("whatsapp") || "";
      const county = formData.get("county") || "";
      const subcounty = formData.get("subcounty") || "";
      const location = formData.get("location") || "";
      const age = formData.get("age") || "";
      const details = formData.get("details") || "";

      /*
        National ID is deliberately not placed in a WhatsApp URL.
        It should only be collected and transmitted through a
        properly secured registration system.
      */

      const message =
        "KAZIMAX KENYA - AGENT REGISTRATION\n\n" +

        "Full Name: " + name + "\n" +
        "Phone Number: " + phone + "\n" +
        "WhatsApp Number: " + whatsapp + "\n" +
        "County: " + county + "\n" +
        "Subcounty: " + subcounty + "\n" +
        "Village: " + location + "\n" +
        "Age: " + age + "\n\n" +

        "Additional Information:\n" +
        (details || "None") +

        "\n\nNational ID will be handled through secure registration.\n" +
        "Sent through the KaziMax Kenya website.";

      sendWhatsAppMessage(message);

    });

  }


  // =========================================
  // 8. CLOSE REGISTRATION PANELS AFTER
  //    SUCCESSFUL WHATSAPP HANDOFF
  // =========================================

  // The forms remain open until the user closes them.
  // WhatsApp handoff does not confirm that KaziMax
  // has received or processed a registration.


  // =========================================
  // 9. BASIC CONSOLE CONFIRMATION
  // =========================================

  console.log("KaziMax Kenya website script loaded successfully.");

});
