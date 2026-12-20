// ⚙️'S TILE ICONS BY ITS MENU ENTRIES (his words 2026-12-08 14:03: « Dans la partie settigns, reutilise des icones des pastilles de
// l'app pour les mettre a coté des menus »): each SETTINGS page's entry in the menu gets its tile's icon, as the app draws it
// (images/en/icons/<tile>.png - icons are English's in every language). Found by where each link leads (its path ends with
// settings/<tile>/), whatever the language's prefix; the site's root read from Material's own config, so a page deep down finds it.
// THE ELEMENTS' AND THE SENSORS' TOO (his words 2026-12-09 ~03:30: « like in the settings part of the doc, put the elements icons and the
// sensors icons there », and 2026-12-12 ~02:35): + ADD's icons (images/en/add/<slug>.png) and the SENSORS menu's
// (images/en/sensors/icon-<slug>.png) - the pages' own names; a page with no icon stays as it was.
(function () {
  // THE NODE'S PAGES (his words 2026-12-12: « dans la doc, tu mettras tout les icones des tabs à gauche (comme partout ailleurs) »): its own
  // drawings (NodeRender glyphs), ☰ and ? with them.
  var ICONS = { settings: "images/en/icons/", elements: "images/en/add/", sensors: "images/en/sensors/icon-", node: "images/en/icons/node-" };

  function root() {
    var config = document.getElementById("__config");
    var base = ".";
    try { base = JSON.parse(config.textContent).base || "."; } catch (e) { /* no config: the page's own folder */ }
    return new URL(base.replace(/\/?$/, "/"), location.href);
  }

  function mark() {
    var site = root();
    document.querySelectorAll(".md-nav__link[href]").forEach(function (link) {
      if (link.querySelector("img.tile-icon")) return;
      var path = new URL(link.getAttribute("href"), location.href).pathname;
      var found = path.match(/\/(settings|elements|sensors|node)\/([a-z-]+)\/(index\.html)?$/);
      // SENSORS' own heading: the app's SENSORS tile's icon (his words 2026-12-12: « mettre l'icone "capteurs" a coté des capteurs »).
      if (!found && /\/sensors\/(index\.html)?$/.test(path)) found = [path, "settings", "sensors", "heading"];
      // ELEMENTS' own: GROUPS' icon (his words the same day: « a coté de "elements", met l'icone des GROUPS qui est assez parlante »).
      if (!found && /\/elements\/(index\.html)?$/.test(path)) found = [path, "elements", "groups", "heading"];
      // THE APP'S CHANGELOGS: the node's own icon (his words 2026-12-20: « add the same icon for the changelogs of easyOSC in its column »).
      if (!found && /\/changelogs(-windows)?\/(index\.html)?$/.test(path)) found = [path, "node", "changelogs"];
      if (!found) return;
      var icon = document.createElement("img");
      icon.className = "tile-icon" + (found[3] === "heading" ? " of-heading" : "");
      icon.alt = "";
      icon.onerror = function () { icon.remove(); };
      icon.src = new URL(ICONS[found[1]] + found[2] + ".png", site).href;
      link.insertBefore(icon, link.firstChild);
    });
  }

  // Material may swap pages without reloading (instant navigation): marked again each time a page is shown.
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(mark);
  else document.addEventListener("DOMContentLoaded", mark);
})();
