/* Muhammad Faizan Tariq — portfolio analytics + interactions.
 *
 * UTM capture + key-action event tracking with a single config object.
 * With no analytics configured every event is simply logged to the
 * console — zero network calls and zero errors (safe on file:// too).
 */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
   * CONFIG — set ONE value to enable an analytics provider.
   * Cloudflare Web Analytics: set cloudflareToken (beacon auto-loaded).
   * GA4: set ga4MeasurementId (e.g. "G-XXXXXXXXXX") — gtag.js auto-loads.
   * Plausible: set plausibleDomain → https://plausible.io/js/script.js loads.
   * ------------------------------------------------------------------ */
  var ANALYTICS_CONFIG = {
    cloudflareToken: "",
    ga4MeasurementId: "",
    plausibleDomain: ""
  };

  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"];
  var STORAGE_KEY = "careerSeoUtm";

  /* ---- 1. Capture UTM parameters into sessionStorage ---------------- */
  function captureUtm() {
    var params = new URLSearchParams(window.location.search);
    var captured = {};
    var hasAny = false;
    UTM_KEYS.forEach(function (key) {
      var value = params.get(key);
      if (value) {
        captured[key] = value.slice(0, 120);
        hasAny = true;
      }
    });
    try {
      var stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
      if (hasAny) {
        Object.keys(captured).forEach(function (key) { stored[key] = captured[key]; });
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      }
      return stored;
    } catch (err) {
      return captured; // storage unavailable (e.g. blocked cookies) — safe fallback
    }
  }

  function getUtm() {
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  /* ---- 2. Optional analytics providers (no-op when unconfigured) ---- */
  function loadScript(src, attrs) {
    var s = document.createElement("script");
    s.src = src;
    s.async = true;
    Object.keys(attrs || {}).forEach(function (k) { s.setAttribute(k, attrs[k]); });
    document.head.appendChild(s);
    return s;
  }

  function initAnalytics() {
    if (ANALYTICS_CONFIG.cloudflareToken) {
      loadScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: ANALYTICS_CONFIG.cloudflareToken })
      });
    }
    if (ANALYTICS_CONFIG.ga4MeasurementId) {
      loadScript("https://www.googletagmanager.com/gtag/js?id=" +
        encodeURIComponent(ANALYTICS_CONFIG.ga4MeasurementId));
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", ANALYTICS_CONFIG.ga4MeasurementId);
    }
    if (ANALYTICS_CONFIG.plausibleDomain) {
      loadScript("https://plausible.io/js/script.js", {
        "data-domain": ANALYTICS_CONFIG.plausibleDomain
      });
    }
  }

  /* ---- 3. Event tracking -------------------------------------------- */
  function track(eventName, extra) {
    var payload = Object.assign({ event: eventName }, getUtm(), extra || {});
    if (window.gtag) { window.gtag("event", eventName, payload); }
    if (window.plausible) { window.plausible(eventName, { props: payload }); }
    if (window.console && console.debug) { console.debug("[career-seo]", payload); }
  }

  function wireTrackedClicks() {
    var tracked = document.querySelectorAll("[data-track]");
    Array.prototype.forEach.call(tracked, function (el) {
      if (el.hasAttribute("data-expand")) { return; }
      el.addEventListener("click", function () {
        track(el.getAttribute("data-track"), { href: el.getAttribute("href") || "" });
      });
    });
  }

  /* ---- 4. Project expand/collapse ------------------------------------ */
  function wireExpanders() {
    var buttons = document.querySelectorAll("[data-expand]");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-expand"));
        if (!target) { return; }
        var opening = target.hidden;
        target.hidden = !opening;
        btn.setAttribute("aria-expanded", String(opening));
        btn.textContent = opening ? "Show less" : "Read more";
        if (opening) { track("project_expand", { target: btn.getAttribute("data-expand") }); }
      });
    });
  }

  /* ---- 5. Footer year -------------------------------------------------- */
  function setYear() {
    var el = document.getElementById("year");
    if (el) { el.textContent = String(new Date().getFullYear()); }
  }

  function init() {
    captureUtm();
    initAnalytics();
    wireTrackedClicks();
    wireExpanders();
    setYear();
    track("page_view");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
