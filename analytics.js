// ==========================================================
// COOKIE BANNER + GOOGLE ANALYTICS
// ==========================================================

// ----------------------------------------------------------
// TODO ALENA: Put our Google Analytics Measurement ID here,
// between the quotes. It looks like this: G-XXXXXXXXXX
// While it is empty, nothing is sent to Google.
// ----------------------------------------------------------
const GA_MEASUREMENT_ID = "";

const CONSENT_KEY = "firstone_cookie_choice"; // saved as "accepted" or "rejected"
const cookieBanner = document.getElementById("cookie-banner");
let analyticsLoaded = false;

// 1. Read the saved choice. Some browsers block storage, so we use try/catch.
let cookieChoice = null;
try {
  cookieChoice = localStorage.getItem(CONSENT_KEY);
} catch (error) {
  // Storage is blocked: we simply ask again on the next visit.
}

// 2. Google's standard function. It puts events in a list for Google Analytics.
window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}

// 3. Load Google Analytics. This only happens AFTER the visitor accepts.
function loadAnalytics() {
  if (analyticsLoaded || GA_MEASUREMENT_ID === "") return;
  analyticsLoaded = true;

  // Allow statistics, but no advertising.
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID, { allow_google_signals: false });

  const googleScript = document.createElement("script");
  googleScript.async = true;
  googleScript.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
  document.head.appendChild(googleScript);
}

// 4. script.js calls this function for every event.
//    The browser console (F12) shows what happens, which helps with testing.
function trackEvent(name, details = {}) {
  if (cookieChoice !== "accepted") {
    console.log("Not sent (no consent):", name, details);
  } else if (GA_MEASUREMENT_ID === "") {
    console.log("Not sent (Measurement ID missing):", name, details);
  } else {
    gtag("event", name, details);
    console.log("Sent:", name, details);
  }
}

// 5. Delete the Google Analytics cookies (their names start with _ga).
function deleteAnalyticsCookies() {
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name.startsWith("_ga")) {
      const expired = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      document.cookie = expired;
      document.cookie = expired + "; domain=" + location.hostname;
    }
  }
}

// 6. Save the choice when the visitor clicks Accept or Reject.
function saveCookieChoice(choice) {
  cookieChoice = choice;
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch (error) {
    // Storage is blocked: the choice is valid until the page is closed.
  }
  cookieBanner.close();

  if (choice === "accepted") {
    loadAnalytics();
  } else {
    if (analyticsLoaded) window["ga-disable-" + GA_MEASUREMENT_ID] = true; // stop at once
    deleteAnalyticsCookies();
    if (analyticsLoaded) location.reload(); // restart without Google's script
  }
}

document.getElementById("cookie-accept").addEventListener("click", () => saveCookieChoice("accepted"));
document.getElementById("cookie-reject").addEventListener("click", () => saveCookieChoice("rejected"));
document.getElementById("cookie-settings").addEventListener("click", () => cookieBanner.showModal());

// The Escape key may close the banner only if a choice was already made.
cookieBanner.addEventListener("cancel", (event) => {
  if (cookieChoice === null) event.preventDefault();
});
cookieBanner.addEventListener("close", () => {
  if (cookieChoice === null) cookieBanner.showModal();
});

// 7. When the page opens: use the saved choice, or ask.
if (cookieChoice === "accepted") {
  loadAnalytics();
}
if (cookieChoice === null || location.hash === "#cookie-settings") {
  cookieBanner.showModal();
}
