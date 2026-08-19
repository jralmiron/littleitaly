(function (window, document) {
  'use strict';

  var PIXEL_ID = '2317179009109054';
  var CONSENT_KEY = 'littleItalyMetaMarketingConsent';
  var ACCEPTED = 'accepted';
  var REJECTED = 'rejected';

  function getConsentStatus() {
    try {
      var value = window.localStorage.getItem(CONSENT_KEY);
      return value === ACCEPTED || value === REJECTED ? value : 'unknown';
    } catch (error) {
      return 'unknown';
    }
  }

  function saveConsentStatus(status) {
    try {
      window.localStorage.setItem(CONSENT_KEY, status);
      return true;
    } catch (error) {
      return false;
    }
  }

  function hasConsent() {
    return getConsentStatus() === ACCEPTED;
  }

  function loadPixel() {
    if (!hasConsent()) return false;

    if (!window.fbq) {
      var fbq = function () {
        fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
      };
      if (!window._fbq) window._fbq = fbq;
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      fbq.queue = [];
      window.fbq = fbq;
    }

    if (!document.querySelector('script[data-little-italy-ads-pixel]')) {
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      script.setAttribute('data-little-italy-ads-pixel', PIXEL_ID);
      document.head.appendChild(script);
    }

    if (!window.__littleItalyAdsPixelInitialized) {
      window.fbq('init', PIXEL_ID);
      window.__littleItalyAdsPixelInitialized = true;
    }

    return true;
  }

  function track(eventName) {
    if (!loadPixel() || typeof window.fbq !== 'function') return false;
    window.fbq('track', eventName);
    return true;
  }

  function trackPageViewOnce() {
    if (window.__littleItalyAdsPageViewTracked) return false;
    if (!track('PageView')) return false;
    window.__littleItalyAdsPageViewTracked = true;
    return true;
  }

  function accept() {
    if (!saveConsentStatus(ACCEPTED)) return false;
    trackPageViewOnce();
    return true;
  }

  function reject() {
    return saveConsentStatus(REJECTED);
  }

  function trackInitiateCheckout() {
    return track('InitiateCheckout');
  }

  window.LittleItalyAdsMeta = {
    pixelId: PIXEL_ID,
    getConsentStatus: getConsentStatus,
    hasConsent: hasConsent,
    accept: accept,
    reject: reject,
    trackPageView: trackPageViewOnce,
    trackInitiateCheckout: trackInitiateCheckout
  };

  if (window.top === window.self && hasConsent()) trackPageViewOnce();
})(window, document);
