
/* =========================================
   KAZIMAX KENYA
   FIREBASE + WEBSITE + LIVE CATALOGUE
   Firebase SDK 13.5.1
   PART 1 OF 2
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
    return value.split(/\n|,/).map(item => item.trim()).filter(Boolean);
  }

  return [];
}

function showMessage(element, message) {
  if (element) {
    element.innerHTML =
      `<div class="catalogue-message">${escapeHTML(message)}</div>`;
  }
}


/* 3. START WEBSITE */

function startKaziMaxWebsite() {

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
      event.preventDefault();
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
    console.error("Menu error: #menuToggle or #mainNav was not found.");
  }


  /* 5. MOBILE MENU DISPLAY STYLES */

  const menuStyles = document.createElement("style");

  menuStyles.textContent = `
    @media (max-width: 768px) {
      .site-header {
        position: relative;
      }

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
    }
  `;

  document.head.appendChild(menuStyles);


  /* 6. REGISTRATION PANELS */

  function closeAllRegistrationPanels() {
    document.querySelectorAll(".registration-panel").forEach(panel => {
      panel.hidden = true;
    });
  }

  document.addEventListener("click", function (event) {

    const openButton = event.target.closest("[data-open]");
    const closeButton = event.target.closest("[data-close]");

    if (openButton) {

      const panelId = openButton.getAttribute("data-open");
      const panel = document.getElementById(panelId);

      if (!panel) {
        console.error("Registration panel not found:", panelId);
        return;
      }

      const wasOpen = !panel.hidden;

      closeAllRegistrationPanels();

      if (!wasOpen) {
        panel.hidden = false;

        panel.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    }

    if (closeButton) {
      const panel = closeButton.closest(".registration-panel");
      if (panel) panel.hidden = true;
    }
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

    Object.entries(data).forEach(([key, value]) => {
      if (value) {
        message += key + ": " + value + "\n";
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
    title,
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
        formatMessage(title, messageData(data))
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
          "Full Name": data.name || document.getElementById("bookingName")?.value,
          "Phone Number": data.phone || document.getElementById("bookingPhone")?.value,
          "Service Required": data.service || document.getElementById("bookingService")?.value,
          "Job Location": data.location || document.getElementById("bookingLocation")?.value,
          "Preferred Date": data.date || document.getElementById("bookingDate")?.value,
          "Duration / Quantity": data.duration || document.getElementById("bookingDuration")?.value,
          "Additional Details": data.details || document.getElementById("bookingDetails")?.value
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
          "Full Name": data.name || document.getElementById("ownerName")?.value,
          "Business Name": data.business || document.getElementById("ownerBusiness")?.value,
          "Email Address": data.email || document.getElementById("ownerEmail")?.value,
          "Phone Number": data.phone || document.getElementById("ownerPhone")?.value,
          "Equipment / Vehicle": data.equipment || document.getElementById("ownerEquipment")?.value,
          "Town of Operation": data.location || document.getElementById("ownerLocation")?.value,
          "Preferred Communication": data.communication || document.getElementById("ownerCommunication")?.value,
          "Additional Information": data.details || document.getElementById("ownerDetails")?.value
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
          "Full Name": data.name || document.getElementById("agentName")?.value,
          "Phone Number": data.phone || document.getElementById("agentPhone")?.value,
          "County": data.county || document.getElementById("agentCounty")?.value,
          "Sub-county": data.subcounty || document.getElementById("agentSubcounty")?.value,
          "Village / Area": data.village || document.getElementById("agentVillage")?.value,
          "Age": data.age || document.getElementById("agentAge")?.value,
          "Additional Information": data.details || document.getElementById("agentDetails")?.value
        })
      );
    });
  }


  /* 13. CREATE CATALOGUE SECTION */

  const servicesSection = document.getElementById("services");

  if (!servicesSection) {
    console.error("The #services section was not found.");
    return;
  }

  if (!document.getElementById("catalogue")) {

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
  }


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


  /* END OF PART 1
     PART 2 CONTINUES INSIDE startKaziMaxWebsite()
     DO NOT CLOSE THE FUNCTION HERE.
  */
  /* ================================
     PART 2: COMPLETE SERVICE CATALOGUE
  ================================= */

  // Catalogue elements
  const catalogueSection = document.getElementById("catalogue");
  const catalogueGrid = document.getElementById("catalogueGrid");
  const catalogueSearch = document.getElementById("catalogueSearch");
  const catalogueFilters = document.getElementById("catalogueFilters");

  let catalogueItems = [];
  let activeCategory = "all";
  let searchTerm = "";

  // Create service details overlay
  let detailsOverlay = document.getElementById("catalogueDetailsOverlay");

  if (!detailsOverlay) {
    detailsOverlay = document.createElement("div");
    detailsOverlay.id = "catalogueDetailsOverlay";
    detailsOverlay.className = "catalogue-details-overlay";

    detailsOverlay.innerHTML = `
      <div class="catalogue-details-panel" role="dialog"
           aria-modal="true" aria-labelledby="catalogueDetailsTitle">
        <button type="button" class="catalogue-details-close"
                aria-label="Close details">&times;</button>
        <div id="catalogueDetailsContent"></div>
      </div>
    `;

    document.body.appendChild(detailsOverlay);
  }

  const detailsContent =
    document.getElementById("catalogueDetailsContent");

  // Close service details
  function closeCatalogueDetails() {
    detailsOverlay.classList.remove("active");
    document.body.classList.remove("catalogue-modal-open");
  }

  detailsOverlay.addEventListener("click", function (event) {
    if (
      event.target === detailsOverlay ||
      event.target.closest(".catalogue-details-close")
    ) {
      closeCatalogueDetails();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeCatalogueDetails();
    }
  });

  // Display a service's full information
  function showCatalogueDetails(item) {
    const name = escapeHTML(item.name || item.title || "Service");
    const category = escapeHTML(item.category || "General service");
    const description = escapeHTML(
      item.description || "Contact KaziMax for more information."
    );
    const image = safeImageURL(item.image || item.imageURL || "");

    const uses = toList(item.uses);
    const requirements = toList(item.requirements);
    const faqs = toList(item.faqs);

    const price = escapeHTML(
      item.price || item.startingPrice || "Request a quotation"
    );

    const unit = escapeHTML(item.unit || "");
    const availability = escapeHTML(
      item.availability || "Subject to confirmation"
    );

    const coverage = escapeHTML(
      item.coverage || "Availability depends on your location."
    );

    detailsContent.innerHTML = `
      ${image ? `
        <img class="catalogue-details-image"
             src="${image}"
             alt="${name}"
             loading="lazy">
      ` : ""}

      <p class="catalogue-details-category">${category}</p>

      <h2 id="catalogueDetailsTitle">${name}</h2>

      <p>${description}</p>

      <div class="catalogue-details-information">
        <p><strong>Price:</strong> ${price} ${unit}</p>
        <p><strong>Availability:</strong> ${availability}</p>
        <p><strong>Coverage:</strong> ${coverage}</p>
      </div>

      ${uses.length ? `
        <h3>Common uses</h3>
        <ul>
          ${uses.map(value =>
            `<li>${escapeHTML(value)}</li>`
          ).join("")}
        </ul>
      ` : ""}

      ${requirements.length ? `
        <h3>What you may need</h3>
        <ul>
          ${requirements.map(value =>
            `<li>${escapeHTML(value)}</li>`
          ).join("")}
        </ul>
      ` : ""}

      ${faqs.length ? `
        <h3>Frequently asked questions</h3>
        <ul>
          ${faqs.map(value =>
            `<li>${escapeHTML(value)}</li>`
          ).join("")}
        </ul>
      ` : ""}

      <button type="button"
              class="catalogue-book-button"
              data-catalogue-book="${escapeHTML(item.name || item.title || "")}">
        Book this service
      </button>
    `;

    detailsOverlay.classList.add("active");
    document.body.classList.add("catalogue-modal-open");
  }

  // Send the selected service to the booking form
  function bookCatalogueService(serviceName, item) {
    const bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) {
      alert("The booking form could not be found.");
      return;
    }

    const serviceSelect =
      bookingForm.querySelector("#bookingService");

    if (serviceSelect && serviceName) {
      let matchingOption = Array.from(serviceSelect.options).find(
        option =>
          option.value.toLowerCase() === serviceName.toLowerCase() ||
          option.textContent.toLowerCase() === serviceName.toLowerCase()
      );

      if (!matchingOption) {
        matchingOption = document.createElement("option");
        matchingOption.value = serviceName;
        matchingOption.textContent = serviceName;
        serviceSelect.appendChild(matchingOption);
      }

      serviceSelect.value = matchingOption.value;
    }

    const detailsField =
      bookingForm.querySelector("#bookingDetails");

    if (detailsField && item) {
      const description = item.description || "";
      const existingText = detailsField.value.trim();

      detailsField.value =
        `Selected service: ${serviceName}\n` +
        (description ? `Service information: ${description}\n` : "") +
        (existingText ? `Additional details: ${existingText}` : "");
    }

    closeCatalogueDetails();

    bookingForm.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  // Catalogue category filters
  if (catalogueFilters) {
    catalogueFilters.addEventListener("click", function (event) {
      const filterButton = event.target.closest("[data-category]");

      if (!filterButton) return;

      activeCategory = filterButton.dataset.category || "all";

      catalogueFilters
        .querySelectorAll("[data-category]")
        .forEach(button => {
          button.classList.toggle(
            "active",
            button === filterButton
          );
        });

      renderCatalogue();
    });
  }

  // Catalogue search
  if (catalogueSearch) {
    catalogueSearch.addEventListener("input", function () {
      searchTerm = catalogueSearch.value.trim().toLowerCase();
      renderCatalogue();
    });
  }

  // Render catalogue cards
  function renderCatalogue() {
    if (!catalogueGrid) return;

    const filteredItems = catalogueItems.filter(item => {
      const category = String(item.category || "").toLowerCase();
      const name = String(item.name || item.title || "").toLowerCase();
      const description = String(item.description || "").toLowerCase();

      const matchesCategory =
        activeCategory === "all" ||
        category === activeCategory.toLowerCase();

      const matchesSearch =
        !searchTerm ||
        name.includes(searchTerm) ||
        category.includes(searchTerm) ||
        description.includes(searchTerm);

      return matchesCategory && matchesSearch;
    });

    if (!filteredItems.length) {
      catalogueGrid.innerHTML = `
        <div class="catalogue-empty">
          <h3>No services found</h3>
          <p>Try another search or category.</p>
        </div>
      `;
      return;
    }

    catalogueGrid.innerHTML = filteredItems.map(item => {
      const name = escapeHTML(item.name || item.title || "Service");
      const category = escapeHTML(item.category || "General");
      const description = escapeHTML(
        item.description || "Contact KaziMax for service information."
      );

      const image = safeImageURL(item.image || item.imageURL || "");

      const price = escapeHTML(
        item.price || item.startingPrice || "Request a quotation"
      );

      return `
        <article class="catalogue-card">
          ${image ? `
            <img src="${image}"
                 alt="${name}"
                 loading="lazy"
                 class="catalogue-card-image">
          ` : ""}

          <div class="catalogue-card-content">
            <span class="catalogue-card-category">${category}</span>

            <h3>${name}</h3>

            <p>${description}</p>

            <p class="catalogue-card-price">
              <strong>${price}</strong>
            </p>

            <div class="catalogue-card-actions">
              <button type="button"
                      class="catalogue-details-button"
                      data-catalogue-details="${escapeHTML(item.id)}">
                View details
              </button>

              <button type="button"
                      class="catalogue-book-button"
                      data-catalogue-book="${name}">
                Book now
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // Handle catalogue card buttons
  if (catalogueGrid) {
    catalogueGrid.addEventListener("click", function (event) {
      const detailsButton =
        event.target.closest("[data-catalogue-details]");

      const bookButton =
        event.target.closest("[data-catalogue-book]");

      if (detailsButton) {
        const selectedItem = catalogueItems.find(
          item => item.id === detailsButton.dataset.catalogueDetails
        );

        if (selectedItem) {
          showCatalogueDetails(selectedItem);
        }

        return;
      }

      if (bookButton) {
        const serviceName = bookButton.dataset.catalogueBook;

        const selectedItem = catalogueItems.find(
          item =>
            (item.name || item.title || "") === serviceName
        );

        bookCatalogueService(serviceName, selectedItem);
      }
    });
  }

  // Handle the Book button inside the details overlay
  if (detailsContent) {
    detailsContent.addEventListener("click", function (event) {
      const bookButton =
        event.target.closest("[data-catalogue-book]");

      if (!bookButton) return;

      const serviceName = bookButton.dataset.catalogueBook;

      const selectedItem = catalogueItems.find(
        item =>
          (item.name || item.title || "") === serviceName
      );

      bookCatalogueService(serviceName, selectedItem);
    });
  }

  // Load published catalogue items from Firestore
  async function loadCatalogue() {
    if (!catalogueGrid) return;

    catalogueGrid.innerHTML = `
      <p class="catalogue-loading">Loading KaziMax services...</p>
    `;

    try {
      const catalogueSnapshot = await getDocs(
        collection(db, "catalogue")
      );

      catalogueItems = catalogueSnapshot.docs
        .map(documentSnapshot => ({
          id: documentSnapshot.id,
          ...documentSnapshot.data()
        }))
        .filter(item => item.published === true);

      renderCatalogue();

    } catch (error) {
      console.error("Catalogue loading error:", error);

      catalogueGrid.innerHTML = `
        <div class="catalogue-empty">
          <h3>Services are temporarily unavailable</h3>
          <p>Please try again later or contact KaziMax.</p>
        </div>
      `;
    }
  }

  // Load catalogue when the page starts
  loadCatalogue();

  console.log("KaziMax Kenya website script loaded successfully.");
}

// Start the website after the page is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startKaziMaxWebsite);
} else {
  startKaziMaxWebsite();
}
