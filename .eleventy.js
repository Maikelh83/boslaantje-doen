module.exports = function (eleventyConfig) {

// Statische bestanden 1-op-1 meekopiëren naar de build-output.
eleventyConfig.addPassthroughCopy('src/robots.txt');
// Cloudflare Pages-redirects (voorbereid voor fase 2 van de merksplitsing,
// zie NOTES-MORGEN.md en src/_redirects zelf voor uitleg).
eleventyConfig.addPassthroughCopy('src/_redirects');
eleventyConfig.addPassthroughCopy('src/images');
eleventyConfig.addPassthroughCopy('src/fonts');
eleventyConfig.addPassthroughCopy('src/sitemap.xml');
eleventyConfig.addPassthroughCopy('src/index.html');
eleventyConfig.addPassthroughCopy('src/voorwaarden.html');
eleventyConfig.addPassthroughCopy('src/menu.html');
eleventyConfig.addPassthroughCopy('src/veelgestelde-vragen.html');
eleventyConfig.addPassthroughCopy('src/storing-paneel.html');

// De tussenpagina /bestellen is weg. Oude URL's gaan met een 301 in
// src/_redirects naar de webshop. bestellen-bedankt.html blijft de
// bedankpagina van de Mollie-orderflow.
eleventyConfig.addPassthroughCopy('src/bestellen-bedankt.html');
eleventyConfig.addPassthroughCopy('src/producten.json');
// Kortingscodes voor de bestelpagina — bewerk dit bestand om codes toe
// te voegen/aan te passen (zie _opmerking in het bestand zelf).
eleventyConfig.addPassthroughCopy('src/coupons.json');
// Marketingdashboard (wachtwoord-beveiligd, leest via /api/dashboard-data uit D1).
eleventyConfig.addPassthroughCopy('src/dashboard.html');
// Loyaliteitssysteem: personeelspagina (kassa) — wachtwoord-beveiligd,
// spaarkaarten aanmaken en zegels toekennen via /api/loyalty-*.
eleventyConfig.addPassthroughCopy('src/kassa-loyaliteit.html');
// POS-kassa: bestelscherm + winkelwagen voor personeel achter de balie,
// koppelt via /api/kassa-order. Fase 1: personeel toetst het te betalen
// bedrag nog zelf over op het losse pinapparaat (CCV-koppeling volgt later
// zodra duidelijk is welk protocol/terminal daarvoor werkt).
eleventyConfig.addPassthroughCopy('src/kassa.html');
// Keukenscherm: digitale werkbon voor personeel in de keuken — toont
// live alle betaalde kassa- en online bestellingen (koppelt via
// /api/keuken-orders en /api/keuken-klaar) totdat de losse bonprinter
// er is. Zie NOTES-MORGEN.md voor de afweging scherm vs. printer.
eleventyConfig.addPassthroughCopy('src/kassa-keuken.html');

// Admin/personeelspagina voor pijler 7 (zakelijke accounts): goedkeuren,
// korting/factuur-instellingen per klant beheren, drempelbedrag instellen.
// Koppelt via /api/admin/zakelijke-klanten (staff-wachtwoord-gated).
eleventyConfig.addPassthroughCopy('src/kassa-zakelijke-klanten.html');

// Admin/personeelspagina voor de bezorgzone (geografische afstandscontrole
// bij bezorgen): maximale bezorgafstand + gestaffelde bezorgkosten instellen.
// Koppelt via /api/admin/bezorgzone-instellingen (staff-wachtwoord-gated).
eleventyConfig.addPassthroughCopy('src/kassa-bezorgzone.html');

// PWA Bezorger-app: personeelspagina om open bezorgorders tot 'ritten' te
// bundelen (kassa-ritten.html, koppelt via /api/admin/ritten), en de
// bezorger-app zelf waarmee de chauffeur een rit start en stop voor stop
// aflevert (kassa-bezorger.html, koppelt via /api/bezorger-ritten). Beide
// staff-wachtwoord-gated, zelfde patroon als kassa-bezorgzone.html hierboven.
eleventyConfig.addPassthroughCopy('src/kassa-ritten.html');
eleventyConfig.addPassthroughCopy('src/kassa-bezorger.html');

// 'Aan de deur betalen': callback-pagina waar SumUp de chauffeur naartoe
// terugstuurt na een PIN-betaling (Tap to Pay), gestart vanuit
// kassa-bezorger.html (generateSumUpUrl()). Koppelt via de bestaande
// 'markeer_betaald'-actie in /api/bezorger-ritten - zelfde staff-wachtwoord-
// gate als de rest van de bezorger-app, alleen via het wachtwoord in de
// meegegeven callback-URL i.p.v. een lockscreen (zie het bestand zelf).
eleventyConfig.addPassthroughCopy('src/kassa-bezorger-betaling.html');

// Personeelsnummer-fundament: medewerkers toevoegen/pincode resetten,
// koppelt via /api/admin/medewerkers (staff-wachtwoord-gated). Wordt door
// kassa-bezorger.html gebruikt via /api/personeel/login.
eleventyConfig.addPassthroughCopy('src/kassa-personeel.html');

// Personeelsplanning voor Snackbar De Boslaan: weekrooster, beschikbaarheid,
// verlof/ziekmeldingen en werkuren. Beheerpagina (kassa-planning.html,
// staff-wachtwoord-gated, koppelt via /api/admin/planning) en de
// medewerker-facing pagina (personeel-rooster.html, gekoppeld via het
// bestaande personeelsnummer+pincode-inlogsysteem uit /api/personeel/login,
// koppelt verder via /api/personeel/planning).
eleventyConfig.addPassthroughCopy('src/kassa-planning.html');
eleventyConfig.addPassthroughCopy('src/personeel-rooster.html');

// Klant-facing account-pagina's voor pijler 7 (zakelijke accounts): registreren
// en inloggen. Koppelen via /api/auth/register en /api/auth/login.
eleventyConfig.addPassthroughCopy('src/account-registreren.html');
eleventyConfig.addPassthroughCopy('src/account-inloggen.html');

// Actie-pop-up (homepage): platte JSON-databestand, door Decap CMS
// rechtstreeks in dit formaat weggeschreven (geen Eleventy-verwerking
// nodig — index.html haalt 'm zelf op met fetch('actie.json')).
eleventyConfig.addPassthroughCopy('src/actie.json');

// Decap CMS admin-UI (config.yml + index.html) gewoon meekopiëren.
eleventyConfig.addPassthroughCopy('admin');
  // PWA-fundament: manifest, service worker en install-bannerscript.
  eleventyConfig.addPassthroughCopy('src/manifest.json');
  eleventyConfig.addPassthroughCopy('src/sw.js');
  eleventyConfig.addPassthroughCopy('src/pwa-install.js');
  eleventyConfig.addPassthroughCopy('src/feestdagen.js');
  // Gedeelde cookiebanner + toestemming-gated GA4/Meta Pixel.
  // Moet als echt .js-bestand in de Pages-output staan: zonder dit bestand
  // valt Cloudflare Pages terug op index.html (SPA-fallback), waardoor
  // /consent.js HTML teruggeeft in plaats van JavaScript.
  eleventyConfig.addPassthroughCopy('src/consent.js');
  // Eigen 404-pagina: zonder 404.html serveert Pages index.html voor
  // ontbrekende paden (inclusief .js-bestanden).
  eleventyConfig.addPassthroughCopy('src/404.html');
  // Los installeerbare PWA voor de bezorger-app (kassa-bezorger.html):
  // eigen manifest met scope '/kassa-bezorger', zodat de chauffeur een
  // apart app-icoon op zijn homescreen krijgt in plaats van de hele
  // personeelspagina. Hergebruikt src/sw.js (dezelfde, cache-loze service
  // worker), maar registreert 'm met een engere scope - zie het losse
  // install-script onderaan kassa-bezorger.html zelf.
  eleventyConfig.addPassthroughCopy('src/manifest-bezorger.json');

// Collectie 'vacatures': open functies voor solliciteren.html.
eleventyConfig.addCollection('vacatures', (api) =>
api.getFilteredByGlob('src/vacatures/*.md')
);

return {
dir: {
input: 'src',
output: '_site',
includes: '_includes',
},
htmlTemplateEngine: 'njk',
markdownTemplateEngine: 'njk',
// BELANGRIJK: alleen .njk (onze pagina's) en .md (de CMS-content) zijn
// 'templates' die Eleventy/Nunjucks verwerkt. index.html en
// voorwaarden.html zijn kant-en-klare, statische bestanden — als .html
// hier ook in staat, probeert Eleventy ze als Nunjucks-template te
// parsen (en verandert het zelfs hun bestandspad), wat de echte inhoud
// kan verminken. addPassthroughCopy hierboven kopieert ze daarom 1-op-1.
templateFormats: ['njk', 'md'],
};
};