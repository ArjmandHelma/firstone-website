// ==========================================================
// COOKIE BANNER + GOOGLE ANALYTICS
// ==========================================================

const GA_MEASUREMENT_ID = "G-W2DGE4NFMC";
const COOKIE_PREFIX = "firstone";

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
  // Set cookie scope before the tag initializes on the shared FH domain.
  gtag("set", "cookie_prefix", COOKIE_PREFIX);
  gtag("set", "cookie_domain", location.hostname);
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

// 5. Only remove cookies belonging to FirstOne.
function deleteAnalyticsCookies() {
  const legacySession = "_ga_" + GA_MEASUREMENT_ID.slice(2);
  const names = [COOKIE_PREFIX + "_ga", COOKIE_PREFIX + legacySession, legacySession];
  for (const name of names) {
    const expired = name + "=; Max-Age=0; Path=/";
    document.cookie = expired;
    if (location.hostname) document.cookie = expired + "; Domain=" + location.hostname;
  }

  // The old session cookie is specific to our stream. The shared _ga is not.
  if (location.hostname === "h75c50.yaka.fh-joanneum.at") {
    document.cookie = legacySession + "=; Max-Age=0; Path=/; Domain=fh-joanneum.at";
  }
}

function stopAnalytics() {
  if (analyticsLoaded) window["ga-disable-" + GA_MEASUREMENT_ID] = true;
  deleteAnalyticsCookies();
  if (analyticsLoaded) location.reload();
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
    stopAnalytics();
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

// Apply withdrawal in other open tabs too.
window.addEventListener("storage", (event) => {
  if (event.storageArea !== localStorage || (event.key !== CONSENT_KEY && event.key !== null)) return;
  if (event.newValue !== "accepted" && analyticsLoaded) {
    cookieChoice = "rejected";
    stopAnalytics();
  }
});

// 7. Clean up after older versions and any late cookie writes on reload.
if (cookieChoice === "accepted") {
  loadAnalytics();
} else if (cookieChoice === "rejected") {
  deleteAnalyticsCookies();
}
if (cookieChoice === null || location.hash === "#cookie-settings") {
  cookieBanner.showModal();
}
