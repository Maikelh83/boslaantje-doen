/* Gedeelde cookiebanner + toestemming-gated meting.
   Niets van Google of Meta wordt geladen vóór Accepteren.
   Weigeren laat alles uit. Consent Mode v2 staat standaard op denied,
   alleen als lokale stub — dat doet zelf geen netwerkverzoek. */
(function () {
  var CONSENT_KEY = 'bd_cookie_consent';
  var GA_ID = 'G-VJS3Q1LRKM';
  var PIXEL_ID = '1042044348475596';

  function grantConsent() {
    if (typeof window.gtag !== 'function') return;
    window.gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
  }

  function ensureGtagStub() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted',
      wait_for_update: 500
    });
  }

  function loadAnalytics() {
    if (window.__bdAnalyticsLoaded) return;
    window.__bdAnalyticsLoaded = true;
    ensureGtagStub();
    grantConsent();

    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');

    var gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(gtagScript);
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { transport_type: 'beacon' });
  }

  function isBestelOnlineLink(anchor) {
    if (!anchor) return false;
    var text = ((anchor.textContent || '') + ' ' + (anchor.getAttribute('aria-label') || '') + ' ' + (anchor.getAttribute('title') || ''))
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
    return text.indexOf('bestel online') !== -1;
  }

  function trackBestelKlik(anchor) {
    if (localStorage.getItem(CONSENT_KEY) !== 'accepted') return;
    if (!window.__bdAnalyticsLoaded) loadAnalytics();

    var linkUrl = anchor.href || '';
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'bestel_klik', {
        link_url: linkUrl,
        transport_type: 'beacon'
      });
    }
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', 'bestel_klik', { link_url: linkUrl });
    }
  }

  document.addEventListener('click', function (event) {
    var node = event.target;
    var anchor = node && node.closest ? node.closest('a') : null;
    if (!isBestelOnlineLink(anchor)) return;
    trackBestelKlik(anchor);
  }, true);

  window.bdCookieSettings = function () {
    localStorage.removeItem(CONSENT_KEY);
    location.reload();
  };

  var consent = localStorage.getItem(CONSENT_KEY);
  if (consent === 'accepted') loadAnalytics();

  function showBanner() {
    if (consent === 'accepted' || consent === 'declined') return;
    if (document.getElementById('cookie-banner')) return;

    var banner = document.createElement('div');
    banner.id = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookiemelding');
    banner.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#4a5d3d;color:#fff;padding:16px 20px;display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:center;font-family:"Open Sans",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 -2px 12px rgba(0,0,0,.15);';
    banner.innerHTML = '<p style="margin:0;flex:1 1 320px;font-size:.95rem;line-height:1.5;max-width:640px;">We gebruiken cookies voor websiteanalyse (Google Analytics) en advertenties (Meta Pixel). Ga je hiermee akkoord? <a href="/voorwaarden" style="color:#fff;text-decoration:underline;">Meer info</a></p><div style="display:flex;gap:10px;flex:0 0 auto;"><button type="button" id="cookie-decline" style="background:transparent;color:#fff;border:1px solid #fff;border-radius:999px;padding:10px 20px;font-size:.9rem;cursor:pointer;">Weigeren</button><button type="button" id="cookie-accept" style="background:#fff;color:#4a5d3d;border:1px solid #fff;border-radius:999px;padding:10px 20px;font-size:.9rem;font-weight:600;cursor:pointer;">Accepteren</button></div>';
    document.body.appendChild(banner);

    document.getElementById('cookie-accept').addEventListener('click', function () {
      localStorage.setItem(CONSENT_KEY, 'accepted');
      consent = 'accepted';
      loadAnalytics();
      banner.remove();
    });
    document.getElementById('cookie-decline').addEventListener('click', function () {
      localStorage.setItem(CONSENT_KEY, 'declined');
      consent = 'declined';
      banner.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showBanner);
  } else {
    showBanner();
  }
})();
