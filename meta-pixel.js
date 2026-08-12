(function (window, document) {
  'use strict';

  var PIXEL_ID = '2317179009109054';
  var CONSENT_KEY = 'littleItalyMetaMarketingConsent';
  var PURCHASE_KEY = 'littleItalyMetaPurchaseConfirmation';

  function hasConsent() {
    try {
      return window.localStorage.getItem(CONSENT_KEY) === 'accepted';
    } catch (error) {
      return false;
    }
  }

  function saveConsent() {
    try {
      window.localStorage.setItem(CONSENT_KEY, 'accepted');
      return true;
    } catch (error) {
      return false;
    }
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

    if (!document.querySelector('script[data-meta-pixel]')) {
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      script.setAttribute('data-meta-pixel', PIXEL_ID);
      document.head.appendChild(script);
    }

    if (!window.__littleItalyMetaPixelInitialized) {
      window.fbq('init', PIXEL_ID);
      window.__littleItalyMetaPixelInitialized = true;
    }

    return true;
  }

  function track(eventName, parameters) {
    if (!loadPixel() || typeof window.fbq !== 'function') return false;
    if (parameters) window.fbq('track', eventName, parameters);
    else window.fbq('track', eventName);
    return true;
  }

  function trackPageViewOnce() {
    if (window.__littleItalyMetaPageViewTracked) return false;
    if (!track('PageView')) return false;
    window.__littleItalyMetaPageViewTracked = true;
    return true;
  }

  function acceptMarketing() {
    if (!saveConsent()) return false;
    return trackPageViewOnce();
  }

  function trackInitiateCheckout() {
    return track('InitiateCheckout');
  }

  function trackPurchaseOnce() {
    if (!hasConsent()) return false;

    try {
      if (window.sessionStorage.getItem(PURCHASE_KEY) === 'tracked') return false;
      if (!track('Purchase')) return false;
      window.sessionStorage.setItem(PURCHASE_KEY, 'tracked');
      return true;
    } catch (error) {
      if (window.__littleItalyMetaPurchaseTracked) return false;
      if (!track('Purchase')) return false;
      window.__littleItalyMetaPurchaseTracked = true;
      return true;
    }
  }

  window.LittleItalyMeta = {
    pixelId: PIXEL_ID,
    hasConsent: hasConsent,
    acceptMarketing: acceptMarketing,
    trackPageView: trackPageViewOnce,
    trackInitiateCheckout: trackInitiateCheckout,
    trackPurchase: trackPurchaseOnce
  };

  if (window.top === window.self && hasConsent()) trackPageViewOnce();
})(window, document);
