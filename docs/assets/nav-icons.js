// ⚙️'S TILE ICONS BY ITS MENU ENTRIES (his words 2026-12-08 14:03: « Dans la partie settigns, reutilise des icones des pastilles de
// l'app pour les mettre a coté des menus »): each SETTINGS page's entry in the menu gets its tile's icon, as the app draws it
// (images/en/icons/<tile>.png - icons are English's in every language). Found by where each link leads (its path ends with
// settings/<tile>/), whatever the language's prefix; the site's root read from Material's own config, so a page deep down finds it.
(function () {
  var TILES = ["osc", "dmx", "node", "bluetooth", "misc", "layouts", "sensors", "theme", "lock", "about"];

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
      var found = path.match(/\/settings\/([a-z]+)\/(index\.html)?$/);
      if (!found || TILES.indexOf(found[1]) < 0) return;
      var icon = document.createElement("img");
      icon.className = "tile-icon";
      icon.alt = "";
      icon.src = new URL("images/en/icons/" + found[1] + ".png", site).href;
      link.insertBefore(icon, link.firstChild);
    });
  }

  // Material may swap pages without reloading (instant navigation): marked again each time a page is shown.
  if (window.document$ && window.document$.subscribe) window.document$.subscribe(mark);
  else document.addEventListener("DOMContentLoaded", mark);
})();
