
/* =========================================
   KAZIMAX KENYA
   FIREBASE + WEBSITE + LIVE CATALOGUE
   Firebase SDK 13.5.1
   ========================================= */

import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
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

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const WHATSAPP_NUMBER = "254742592419";


/* 2. GENERAL HELPERS */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function safeImageURL(value) {
  if (!value) return "";

  try {
    const url = new URL(value, window.location.href);

    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.href;
    }
  } catch (error) {
    console.warn("Invalid image URL:", error);
  }

  return "";
}

function toList(value) {
  if (Array.isArray(value)) return value;

  if (typeof value === "string" && value.trim()) {
    return value.split(/\n|,/).map(v => v.trim()).filter(Boolean);
  }

  return [];
}


/* 3. START WEBSITE */

document.addEventListener("DOMContentLoaded", function () {

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  /* 4. MOBILE NAVIGATION */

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

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", function (event) {
      event.stopPropagation();

      if (mainNav.classList.contains("open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mainNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        closeMenu();
      }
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

  } else {
    console.error("Mobile menu elements not found.");
  }


  /* 5. MOBILE MENU DISPLAY STYLES */

  const menuStyles = document.createElement("style");

  menuStyles.textContent = `
    @media (max-width: 768px) {

      #mainNav:not(.open) {
        display: none !important;
      }

      #mainNav.open {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        z-index: 9998;
        background: #071f46;
        padding: 15px;
        gap: 12px;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 8px 18px #00000030;
      }

      #mainNav.open a {
        display: block;
        padding: 11px 10px;
        color: white;
        text-decoration: none;
      }

      .site-header {
        position: relative;
      }
    }
  `;

  document.head.appendChild(menuStyles);


  /* 6. REGISTRATION PANELS */

  const registrationButtons =
    document.querySelectorAll("[data-open]");

  const closeButtons =
    document.querySelectorAll("[data-close]");

  function closeAllRegistrationPanels() {
    document.querySelectorAll(".registration-panel")
      .forEach(panel => {
        panel.hidden = true;
      });
  }

  registrationButtons.forEach(button => {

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

  closeButtons.forEach(button => {

    button.addEventListener("click", function () {

      const panel = button.closest(".registration-panel");

      if (panel) panel.hidden = true;
    });
  });


  /* 7. FORM HELPERS */

  function collectFormData(form) {
    const formData = new FormData(form);
    const data = {};

    formData.forEach((value, key) => {
      data[key] = String(value).trim();
    });

    return data;
  }

  function formatMessage(title, data) {
    let message = title + "\n\n";

    Object.keys(data).forEach(key => {
      if (data[key]) {
        message += key + ": " + data[key] + "\n";
      }
    });

    message += "\nSent through the KaziMax Kenya website.";

    return message;
  }

  function sendToWhatsApp(message) {
    const whatsappURL =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.location.href = whatsappURL;
  }


  /* 8. FIRESTORE SAVE */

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


  /* 9. PROCESS FORM */

  async function processForm(
    form,
    collectionName,
    messageTitle,
    messageData
  ) {

    if (!form.reportValidity()) return;

    const submitButton = form.querySelector(
      'button[type="submit"], input[type="submit"]'
    );

    const originalText = submitButton
      ? (submitButton.tagName === "INPUT"
          ? submitButton.value
          : submitButton.textContent)
      : "";

    try {

      if (submitButton) {
        submitButton.disabled = true;

        if (submitButton.tagName === "INPUT") {
          submitButton.value = "Saving request...";
        } else {
          submitButton.textContent = "Saving request...";
        }
      }

      const data = collectFormData(form);

      const documentId = await saveToFirestore(
        collectionName,
        data
      );

      alert(
        "Your information has been saved successfully!\n\n" +
        "Reference: " + documentId +
        "\n\nWhatsApp will now open."
      );

      sendToWhatsApp(
        formatMessage(messageTitle, messageData(data))
      );

    } catch (error) {

      console.error("KAZIMAX FIRESTORE ERROR:", error);

      alert(
        "Your information could not be saved.\n\n" +
        "Error: " + error.message +
        "\n\nPlease try again."
      );

    } finally {

      if (submitButton) {
        submitButton.disabled = false;

        if (submitButton.tagName === "INPUT") {
          submitButton.value = originalText;
        } else {
          submitButton.textContent = originalText;
        }
      }
    }
  }


  /* 10. CUSTOMER BOOKINGS */

  const bookingForm = document.getElementById("bookingForm");

  if (bookingForm) {

    bookingForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      await processForm(
        bookingForm,
        "bookings",
        "NEW KAZIMAX SERVICE BOOKING REQUEST",
        data => ({
          "Full Name": data.name,
          "Phone Number": data.phone,
          "Service Required": data.service,
          "Job Location": data.location,
          "Preferred Date": data.date,
          "Duration / Quantity": data.duration,
          "Additional Details": data.details
        })
      );
    });
  }


  /* 11. OWNER REGISTRATION */

  const providerForm = document.getElementById("providerForm");

  if (providerForm) {

    providerForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      await processForm(
        providerForm,
        "truck_owners",
        "NEW KAZIMAX TRUCK / MACHINERY OWNER REGISTRATION",
        data => ({
          "Full Name": data.name,
          "Business Name": data.business,
          "Email Address": data.email,
          "Phone Number": data.phone,
          "Equipment / Vehicle": data.equipment,
          "Town of Operation": data.location,
          "Preferred Communication": data.communication,
          "Additional Information": data.details
        })
      );
    });
  }


  /* 12. AGENT REGISTRATION */

  const workerForm = document.getElementById("workerForm");

  if (workerForm) {

    workerForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      await processForm(
        workerForm,
        "agents",
        "NEW KAZIMAX AGENT REGISTRATION",
        data => ({
          "Full Name": data.name,
          "Phone Number": data.phone,
          "County": data.county,
          "Sub-county": data.subcounty,
          "Village / Area": data.village || data.location,
          "Age": data.age,
          "Additional Information": data.details
        })
      );
    });
  }


  /* =========================================
     13. LIVE KAZIMAX CATALOGUE
     ========================================= */

  const servicesSection = document.getElementById("services");

  if (!servicesSection) {
    console.error("Services section was not found.");
    return;
  }

  const catalogueSection = document.createElement("section");

  catalogueSection.id = "catalogue";
  catalogueSection.className = "section kazimax-catalogue";

  catalogueSection.innerHTML = `
    <div class="container">

      <div class="catalogue-banner">

        <span class="catalogue-brand">
          KAZIMAX KENYA CATALOGUE
        </span>

        <h2>Book from home.</h2>
        <h2>Book from wherever you are.</h2>

        <div class="catalogue-divider"></div>

        <h3>
          If you don't find it in KaziMax, then it's not there.
        </h3>

        <p>Book and get your job done.</p>

      </div>

      <div class="section-heading">
        <span class="eyebrow">EXPLORE OUR SERVICES</span>
        <h2>What Do You Need Today?</h2>
        <p>
          Browse our services, understand what each one offers
          and send your booking request.
        </p>
      </div>

      <div class="catalogue-search">
        <input
          type="search"
          id="catalogueSearch"
          placeholder="Search equipment, materials or services..."
          aria-label="Search catalogue"
        >
      </div>

      <div class="catalogue-filters" id="catalogueFilters">
        <button type="button"
          class="catalogue-filter active"
          data-category="all">
          All services
        </button>
      </div>

      <div id="catalogueResults" class="catalogue-grid">
        <div class="catalogue-message">
          Loading KaziMax services...
        </div>
      </div>

      <p class="catalogue-coverage">
        Serving customers across Kenya. Actual service availability
        depends on location and verified suppliers.
      </p>

    </div>
  `;

  servicesSection.parentNode.insertBefore(
    catalogueSection,
    servicesSection
  );


  /* 14. CATALOGUE NAVIGATION LINK */

  if (mainNav && !mainNav.querySelector('[href="#catalogue"]')) {

    const catalogueLink = document.createElement("a");

    catalogueLink.href = "#catalogue";
    catalogueLink.textContent = "Catalogue";

    const servicesLink =
      mainNav.querySelector('[href="#services"]');

    if (servicesLink) {
      mainNav.insertBefore(catalogueLink, servicesLink);
    } else {
      mainNav.appendChild(catalogueLink);
    }
  }


  /* 15. CATALOGUE STYLES */

  const catalogueStyles = document.createElement("style");

  catalogueStyles.textContent = `

    .catalogue-banner {
      background: #071f46;
      color: white;
      padding: 35px 20px;
      border-radius: 12px;
      text-align: center;
      margin-bottom: 35px;
    }

    .catalogue-banner .catalogue-brand {
      color: #f5bd28;
      font-weight: bold;
      letter-spacing: 2px;
      font-size: 12px;
    }

    .catalogue-banner h2 {
      font-size: clamp(23px, 5vw, 37px);
      margin: 15px 0;
    }

    .catalogue-banner h3 {
      color: #f5bd28;
      font-size: clamp(17px, 3vw, 23px);
      line-height: 1.5;
    }

    .catalogue-divider {
      height: 3px;
      width: 70px;
      background: #f5bd28;
      margin: 20px auto;
    }

    .catalogue-search {
      max-width: 650px;
      margin: 20px auto;
    }

    .catalogue-search input {
      width: 100%;
      box-sizing: border-box;
      padding: 14px;
      border: 1px solid #d5dce6;
      border-radius: 8px;
      font-size: 15px;
    }

    .catalogue-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 20px 0;
    }

    .catalogue-filter {
      background: #edf2f8;
      color: #071f46;
      border: 1px solid #dbe2eb;
      border-radius: 25px;
      padding: 9px 14px;
      font-size: 12px;
      cursor: pointer;
    }

    .catalogue-filter.active {
      background: #071f46;
      color: white;
    }

    .catalogue-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 13px;
    }

    .catalogue-card {
      background: white;
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid #e3e8ef;
      box-shadow: 0 2px 9px #0000000c;
      min-width: 0;
    }

    .catalogue-card img {
      display: block;
      width: 100%;
      height: 145px;
      object-fit: cover;
      background: #e8edf3;
    }

    .catalogue-card-content {
      padding: 12px;
    }

    .catalogue-card h3 {
      color: #071f46;
      font-size: 15px;
      margin: 8px 0;
    }

    .catalogue-card p {
      color: #64748b;
      font-size: 12px;
      line-height: 1.5;
    }

    .catalogue-category {
      color: #9a6b00;
      background: #fff4d1;
      padding: 5px 8px;
      border-radius: 5px;
      font-size: 10px;
      display: inline-block;
    }

    .catalogue-price {
      color: #087443;
      font-weight: bold;
      font-size: 13px;
    }

    .catalogue-card-actions {
      display: flex;
      gap: 7px;
      margin-top: 12px;
    }

    .catalogue-card-actions button {
      flex: 1;
      font-size: 11px;
      padding: 10px 5px;
      border-radius: 6px;
      cursor: pointer;
      border: none;
    }

    .catalogue-details-btn {
      background: #edf2f8;
      color: #071f46;
    }

    .catalogue-book-btn {
      background: #f5bd28;
      color: #071f46;
      font-weight: bold;
    }

    .catalogue-message {
      grid-column: 1 / -1;
      padding: 25px;
      background: #f5f7fa;
      border-radius: 8px;
      text-align: center;
      color: #64748b;
      line-height: 1.6;
    }

    .catalogue-coverage {
      text-align: center;
      font-size: 12px;
      color: #64748b;
      margin-top: 25px;
    }

    .catalogue-detail-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: #071f46bb;
      z-index: 9999;
      padding: 15px;
      overflow-y: auto;
    }

    .catalogue-detail-box {
      background: white;
      max-width: 550px;
      margin: 25px auto;
      border-radius: 12px;
      padding: 18px;
    }

    .catalogue-detail-box img {
      width: 100%;
      max-height: 240px;
      object-fit: cover;
      border-radius: 8px;
    }

    .catalogue-detail-box h2 {
      color: #071f46;
    }

    .catalogue-detail-box p,
    .catalogue-detail-box li {
      line-height: 1.6;
      font-size: 14px;
    }

    .catalogue-detail-close {
      float: right;
      background: #edf2f8;
      color: #071f46;
      border: none;
      padding: 9px 13px;
      border-radius: 6px;
      cursor: pointer;
    }

    .catalogue-detail-book {
      background: #f5bd28;
      color: #071f46;
      border: none;
      border-radius: 7px;
      padding: 12px 18px;
      font-weight: bold;
      cursor: pointer;
      margin-top: 12px;
    }

    @media (max-width: 480px) {

      .catalogue-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 9px;
      }

      .catalogue-card img {
        height: 115px;
      }

      .catalogue-card-content {
        padding: 9px;
      }

      .catalogue-card h3 {
        font-size: 13px;
      }

      .catalogue-card-actions {
        flex-direction: column;
      }

      .catalogue-banner {
        padding: 25px 13px;
      }
    }

    @media (min-width: 750px) {

      .catalogue-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .catalogue-card img {
        height: 190px;
      }
    }
  `;

  document.head.appendChild(catalogueStyles);


  /* 16. SERVICE DETAILS WINDOW */

  const detailOverlay = document.createElement("div");

  detailOverlay.className = "catalogue-detail-overlay";
  detailOverlay.id = "catalogueDetail";

  detailOverlay.innerHTML = `
    <div class="catalogue-detail-box">

      <button type="button"
        class="catalogue-detail-close"
        id="closeCatalogueDetail">
        Close
      </button>

      <div id="catalogueDetailContent"></div>

    </div>
  `;

  document.body.appendChild(detailOverlay);

  const detailContent =
    document.getElementById("catalogueDetailContent");

  function closeCatalogueDetail() {
    detailOverlay.style.display = "none";
  }

  document.getElementById("closeCatalogueDetail")
    .addEventListener("click", closeCatalogueDetail);

  detailOverlay.addEventListener("click", function (event) {
    if (event.target === detailOverlay) {
      closeCatalogueDetail();
    }
  });


  /* 17. CATALOGUE ELEMENTS */

  let catalogueItems = [];
  let selectedCategory = "all";

  const catalogueResults =
    document.getElementById("catalogueResults");

  const catalogueFilters =
    document.getElementById("catalogueFilters");

  const catalogueSearch =
    document.getElementById("catalogueSearch");


  /* 18. CATEGORY FILTERS */

  function renderCatalogueFilters() {

    catalogueFilters.innerHTML = "";

    const allButton = document.createElement("button");

    allButton.type = "button";
    allButton.className =
      "catalogue-filter" +
      (selectedCategory === "all" ? " active" : "");

    allButton.dataset.category = "all";
    allButton.textContent = "All services";

    catalogueFilters.appendChild(allButton);

    const categories = [
      ...new Set(
        catalogueItems.map(item =>
          item.category || "Other Services"
        )
      )
    ];

    categories.forEach(category => {

      const button = document.createElement("button");

      button.type = "button";
      button.className =
        "catalogue-filter" +
        (selectedCategory === category ? " active" : "");

      button.dataset.category = category;
      button.textContent = category;

      catalogueFilters.appendChild(button);
    });
  }

  catalogueFilters.addEventListener("click", function (eve
