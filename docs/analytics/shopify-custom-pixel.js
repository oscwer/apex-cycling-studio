// APEX Cycling Studio
// Shopify Custom Pixel – GTM & GA4

const GTM_ID = "GTM-NBL5L4RF";

window.dataLayer = window.dataLayer || [];

function gtag() {
  window.dataLayer.push(arguments);
}

// Google Consent Mode v2 – privacy-first defaults
gtag("consent", "default", {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied"
});

let analyticsAllowed = false;
let gtmLoaded = false;

function loadGTM() {
  if (gtmLoaded) {
    return;
  }

  gtmLoaded = true;

  window.dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js"
  });

  const script = document.createElement("script");

  script.async = true;
  script.src =
    `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;

  document.head.appendChild(script);
}

function updateConsent(privacy) {
  analyticsAllowed =
    privacy?.analyticsProcessingAllowed === true;

  gtag("consent", "update", {
    analytics_storage: analyticsAllowed
      ? "granted"
      : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  if (analyticsAllowed) {
    loadGTM();
  }
}

// Read initial Shopify privacy permissions
updateConsent(init.customerPrivacy);

// Listen for changes to customer consent
api.customerPrivacy.subscribe(
  "visitorConsentCollected",
  (event) => {
    updateConsent(event.customerPrivacy);
  }
);

// Subscribe to Shopify page views
analytics.subscribe("page_viewed", (event) => {
  if (!analyticsAllowed) {
    return;
  }

  const url = new URL(
    event.context.window.location.href
  );

  // Limit tracking to public storefront pages
  const isStorefrontPage =
    url.pathname === "/" ||
    url.pathname === "/cart" ||
    /^\/(products|collections)(\/|$)/.test(url.pathname);

  if (!isStorefrontPage) {
    return;
  }

  window.dataLayer.push({
    event: "page_viewed",
    page_location: url.origin + url.pathname,
    page_title: event.context.document.title
  });
});
