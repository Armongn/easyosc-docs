// THE PICTURES' ZOOM (his words 2026-12-01: « Fais que a chaque fois qu'on clique dans une image, en mode zoom, on clique dessus
// pour en sortir »): a click on a picture of a page opens it big over the page; a click on it - or anywhere, or Esc - closes it.
// Not the small ones (the + ADD icons, the flags): under 120 px of their own they are words, not pictures. A picture inside a
// link to itself (the hook's « a click opens it full size ») zooms the same way instead of leaving the page.
(function () {
  var layer = null;

  function close() {
    if (layer) {
      layer.remove();
      layer = null;
      document.removeEventListener("keydown", onKey);
    }
  }

  function onKey(e) {
    if (e.key === "Escape") close();
  }

  function open(src, alt) {
    close();
    layer = document.createElement("div");
    layer.className = "vlm-zoom";
    var big = document.createElement("img");
    big.src = src;
    big.alt = alt || "";
    layer.appendChild(big);
    layer.addEventListener("click", close);
    document.body.appendChild(layer);
    document.addEventListener("keydown", onKey);
  }

  document.addEventListener("click", function (e) {
    var img = e.target.closest ? e.target.closest(".md-typeset img") : null;
    if (!img || img.closest(".vlm-zoom")) return;
    if ((img.naturalWidth || img.width) < 120) return;
    var link = img.closest("a");
    if (link && link.getAttribute("href") && link.getAttribute("href").split("/").pop() !== img.getAttribute("src").split("/").pop()) {
      return;                                       // a picture that is a link elsewhere keeps its link
    }
    e.preventDefault();
    open(img.currentSrc || img.src, img.alt);
  });
})();
