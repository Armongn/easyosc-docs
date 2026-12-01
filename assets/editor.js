// THE ✎ HIDDEN FROM VISITORS (his words 2026-12-01: « Oui mais possible de les masquer aux utilisateurs ? »): shown only in a
// browser that opened the site once with ?vlm-edit in its address - kept there (localStorage); ?vlm-edit=off hides it again.
// Not a lock: GitHub saves nothing without his account.
(function () {
  var q = new URLSearchParams(window.location.search);
  if (q.has("vlm-edit")) {
    if (q.get("vlm-edit") === "off") localStorage.removeItem("vlm-edit");
    else localStorage.setItem("vlm-edit", "1");
  }
  if (localStorage.getItem("vlm-edit")) document.documentElement.classList.add("vlm-editor");
})();
