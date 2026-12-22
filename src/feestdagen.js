/* Feestdagen-melding. Toont zich één keer per bezoeker, tot en met 3 januari 2027
   (Europe/Amsterdam). Daarna verschijnt hij niet meer. */
(function () {
  var KEY = "bd_feestdagen_2026_v1";
  var ORDER_URL = "https://www.boslaantjedoen.nl";

  function amsterdamDate() {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Amsterdam",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(new Date());
  }

  if (amsterdamDate() > "2027-01-03") return;
  try {
    if (localStorage.getItem(KEY) === "1") return;
  } catch (e) {
    return;
  }

  function markSeen() {
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
  }

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    if (document.getElementById("bd-feestdagen")) return;

    var style = document.createElement("style");
    style.textContent = [
      "#bd-feestdagen{position:fixed;inset:0;z-index:10000;display:flex;align-items:flex-end;justify-content:center;padding:12px;background:rgba(42,52,36,.46)}",
      "#bd-feestdagen .bd-fd-card{position:relative;width:min(100%,440px);max-height:min(88vh,640px);overflow:auto;background:#f5f3ef;color:#2c3328;border-radius:18px 18px 14px 14px;padding:1.35rem 1.2rem 1.25rem;box-shadow:0 18px 40px -22px rgba(30,40,20,.55);font-family:'Open Sans',system-ui,sans-serif}",
      "#bd-feestdagen .bd-fd-card:before{content:'';display:block;width:42px;height:3px;margin:0 auto 1rem;border-radius:99px;background:#4a5d3d;opacity:.55}",
      "#bd-feestdagen h2{margin:0 2.2rem .15rem 0;font-family:TrashHand,'Segoe Print',cursive;font-weight:400;font-size:2rem;line-height:1.05;color:#4a5d3d}",
      "#bd-feestdagen .bd-fd-lead{margin:.15rem 0 1rem;font-size:.98rem;line-height:1.45;color:#3d4638}",
      "#bd-feestdagen ul{list-style:none;margin:0;padding:0;border-top:1px solid #e4dfd4}",
      "#bd-feestdagen li{display:grid;grid-template-columns:1fr;gap:.1rem;padding:.7rem 0;border-bottom:1px solid #e4dfd4;font-size:.95rem;line-height:1.4}",
      "#bd-feestdagen li strong{font-weight:700;color:#2c3328}",
      "#bd-feestdagen li span{color:#4a5346}",
      "#bd-feestdagen .bd-fd-note{margin:.9rem 0 0;font-size:.92rem;line-height:1.45;color:#3d4638}",
      "#bd-feestdagen .bd-fd-sign{margin:.85rem 0 0;font-family:TrashHand,'Segoe Print',cursive;font-size:1.25rem;color:#4a5d3d}",
      "#bd-feestdagen .bd-fd-close{position:absolute;top:.55rem;right:.55rem;width:40px;height:40px;border:0;border-radius:999px;background:transparent;color:#4a5d3d;font-size:1.45rem;line-height:1;cursor:pointer}",
      "#bd-feestdagen .bd-fd-close:focus-visible,#bd-feestdagen .bd-fd-order:focus-visible{outline:3px solid #4a5d3d;outline-offset:2px}",
      "#bd-feestdagen .bd-fd-order{display:inline-flex;align-items:center;justify-content:center;margin-top:1rem;padding:.75em 1.25em;border-radius:999px;background:#4a5d3d;color:#fff;font-weight:700;text-decoration:none}",
      "#bd-feestdagen .bd-fd-order:hover{background:#37472e}",
      "@media(min-width:640px){#bd-feestdagen{align-items:center;padding:24px}#bd-feestdagen .bd-fd-card{border-radius:18px;padding:1.6rem 1.55rem 1.45rem}#bd-feestdagen h2{font-size:2.25rem}}"
    ].join("");
    document.head.appendChild(style);

    var root = document.createElement("div");
    root.id = "bd-feestdagen";
    root.innerHTML =
      '<div class="bd-fd-card" role="dialog" aria-modal="true" aria-labelledby="bd-fd-title" tabindex="-1">' +
        '<button type="button" class="bd-fd-close" aria-label="Sluiten">&times;</button>' +
        '<h2 id="bd-fd-title">Fijne feestdagen</h2>' +
        '<p class="bd-fd-lead">Onze openingstijden rond de feestdagen.</p>' +
        "<ul>" +
          "<li><strong>Donderdag 24 december</strong><span>Open van 16:00 tot 19:30. Bezorgen kan tot 19:00.</span></li>" +
          "<li><strong>Vrijdag 25 en zaterdag 26 december</strong><span>Gesloten.</span></li>" +
          "<li><strong>28, 29 en 30 december</strong><span>Gewoon open, van 16:00 tot 21:00.</span></li>" +
          "<li><strong>Donderdag 31 december</strong><span>Gesloten.</span></li>" +
          "<li><strong>Vrijdag 1 en zaterdag 2 januari</strong><span>Gesloten.</span></li>" +
        "</ul>" +
        '<p class="bd-fd-note">Vanaf maandag 4 januari zijn we weer normaal open.</p>' +
        '<a class="bd-fd-order" href="' + ORDER_URL + '" target="_blank" rel="noopener">Bestel online</a>' +
        '<p class="bd-fd-sign">Groetjes van team Boslaantje Doen</p>' +
      "</div>";

    var previous = document.activeElement;
    var card = root.querySelector(".bd-fd-card");
    var closeBtn = root.querySelector(".bd-fd-close");

    function close() {
      document.removeEventListener("keydown", onKey);
      root.remove();
      document.documentElement.style.overflow = "";
      if (previous && previous.focus) previous.focus();
    }

    function focusables() {
      return Array.prototype.slice.call(card.querySelectorAll("button, a[href]"));
    }

    function onKey(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    closeBtn.addEventListener("click", close);
    root.addEventListener("click", function (e) {
      if (e.target === root) close();
    });
    document.addEventListener("keydown", onKey);

    document.body.appendChild(root);
    document.documentElement.style.overflow = "hidden";
    markSeen();
    closeBtn.focus();

    // Cookiebanner blijft bereikbaar boven de melding.
    var liftBanner = function () {
      var banner = document.getElementById("cookie-banner");
      if (banner) banner.style.zIndex = "10002";
    };
    liftBanner();
    var obs = new MutationObserver(liftBanner);
    obs.observe(document.body, { childList: true });
    setTimeout(function () { obs.disconnect(); }, 8000);
  });
})();
