
/* =========================================
   KAZIMAX KENYA
   FIREBASE + WEBSITE FUNCTIONALITY
   Firebase SDK 13.5.1
   ========================================= */

import { initializeApp } from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from
  "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


/* 1. FIREBASE CONFIGURATION */

const firebaseConfig = {
  apiKey: "AIzaSyDt1rRLwBHV_YQEgDNbBXXhAfwLf07SOKE",
  authDomain: "kazimax-kenya-b3596.firebaseapp.com",
  projectId: "kazimax-kenya-b3596",
  storageBucket: "kazimax-kenya-b3596.firebasestorage.app",
  messagingSenderId: "653453085289",
  appId: "1:653453085289:web:33db1229609dcb379130f8"
};


/* 2. INITIALIZE FIREBASE */

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const WHATSAPP_NUMBER = "254742592419";


/* 3. WEBSITE FUNCTIONALITY */

document.addEventListener("DOMContentLoaded", function () {

  // AUTOMATIC COPYRIGHT YEAR

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  // MOBILE NAVIGATION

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
      if (mainNav.classList.contains("open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }


  // REGISTRATION PANELS

  const registrationButtons =
    document.querySelectorAll("[data-open]");

  const closeButtons =
    document.querySelectorAll("[data-close]");

  function closeAllRegistrationPanels() {
    document.querySelectorAll(".registration-panel")
      .forEach(function (panel) {
        panel.hidden = true;
      });
  }

  registrationButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const panelId = button.getAttribute("data-open");
      const panel = document.getElementById(panelId);

      if (!panel) return;

      const wasOpen = !panel.hidden;

      closeAllRegistrationPanels();

      if (!wasOpen) {
        panel.hidden = false;

        panel.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  closeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const panel = button.closest(".registration-panel");

      if (panel) panel.hidden = true;
    });
  });


  // COLLECT FORM DATA

  function collectFormData(form) {

    const formData = new FormData(form);
    const data = {};

    formData.forEach(function (value, key) {
      data[key] = String(value).trim();
    });

    return data;
  }


  // FORMAT WHATSAPP MESSAGE

  function formatMessage(title, data) {

    let message = title + "\n\n";

    Object.keys(data).forEach(function (key) {

      if (data[key]) {
        message += key + ": " + data[key] + "\n";
      }
    });

    message += "\nSent through the KaziMax Kenya website.";

    return message;
  }


  // SEND TO WHATSAPP

  function sendToWhatsApp(message) {

    const whatsappURL =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.location.href = whatsappURL;
  }


  // SAVE INFORMATION TO FIRESTORE

  async function saveToFirestore(collectionName, data) {

    const documentData = {
      ...data,
      submittedAt: serverTimestamp(),
      source: "KaziMax Kenya Website"
    };

    const documentReference = await addDoc(
      collection(db, collectionName),
      documentData
    );

    console.log(
      "FIRESTORE SAVE SUCCESSFUL:",
      collectionName,
      documentReference.id
    );

    return documentReference.id;
  }


  // HANDLE FORM SUBMISSION

  async function processForm(
    form,
    collectionName,
    messageTitle,
    messageData
  ) {

    if (!form.reportValidity()) return;

    const submitButton = form.querySelector(
      'button[type="submit"]'
    );

    const originalText = submitButton
      ? submitButton.textContent
      : "";

    try {

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Saving request...";
      }

      const data = collectFormData(form);

      console.log("Submitting to Firestore:", collectionName);
      console.log("Form data:", data);

      const documentId = await saveToFirestore(
        collectionName,
        data
      );

      alert(
        "Your information has been saved successfully!\n\n" +
        "Reference: " + documentId +
        "\n\nWhatsApp will now open."
      );

      const message = formatMessage(
        messageTitle,
        messageData(data)
      );

      sendToWhatsApp(message);

    } catch (error) {

      console.error(
        "KAZIMAX FIRESTORE ERROR:",
        error
      );

      alert(
        "Your information could not be saved to KaziMax.\n\n" +
        "Error: " + error.message +
        "\n\nPlease try again."
      );

    } finally {

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
    }
  }


  // 4. CUSTOMER BOOKING

  const bookingForm = document.getElementById("bookingForm");

  if (bookingForm) {

    bookingForm.addEventListener("submit", async function (event) {

      event.preventDefault();

      await processForm(
        bookingForm,
        "bookings",
        "NEW KAZIMAX SERVICE BOOKING REQUEST",
        function (data) {

          return {
            "Full Name": data.name,
            "Phone Number": data.phone,
            "Service Required": data.service,
            "Job Location": data.location,
            "Preferred Date": data.date,
            "Duration / Quantity": data.duration,
            "Additional Details": data.details
          };

        }
      );
    });
  }


  // 5. TRUCK AND MACHINERY OWNER REGISTRATION

  const providerForm = document.getElementById("providerForm");

  if (providerForm) {

    providerForm.addEventListener("submit", async function (event) {

      event.preventDefault();

      await processForm(
        providerForm,
        "truck_owners",
        "NEW KAZIMAX TRUCK / MACHINERY OWNER REGISTRATION",
        function (data) {

          return {
            "Full Name": data.name,
            "Business Name": data.business,
            "Email Address": data.email,
            "Phone Number": data.phone,
            "Equipment / Vehicle": data.equipment,
            "Town of Operation": data.location,
            "Preferred Communication": data.communication,
            "Additional Information": data.details
          };

        }
      );
    });
  }


  // 6. AGENT REGISTRATION

  const workerForm = document.getElementById("workerForm");

  if (workerForm) {

    workerForm.addEventListener("submit", async function (event) {

      event.preventDefault();

      await processForm(
        workerForm,
        "agents",
        "NEW KAZIMAX AGENT REGISTRATION",
        function (data) {

          return {
            "Full Name": data.name,
            "Phone Number": data.phone,
            "County": data.county,
            "Sub-county": data.subcounty,
            "Village / Area": data.location,
            "Age": data.age,
            "Experience / Additional Information": data.details
          };

        }
      );
    });
  }


  // WEBSITE INITIALIZATION

  console.log("KaziMax Kenya website initialized.");
  console.log("Firebase Firestore initialized.");
  console.log("Bookings collection: bookings");
  console.log("Truck owners collection: truck_owners");
  console.log("Agents collection: agents");

});
