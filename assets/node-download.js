// THE NODE'S DOWNLOAD BUTTONS (his words 2026-12-05: « put a big download button with the windows icon for windows and the
// version number on the doc as well as the 2 linux buttons (with the beta mention) »; his answer 3 / 3 « Lu sur GitHub à
// l'affichage (Recommandé) »): the page asks GitHub for the node's latest release as it opens - the Windows button gets its
// version and its .exe, the two Linux ones their files (easyOSCNode-<version>-linux-x64 / -linux-arm64). THE FILES ONLY, NEVER
// THE RELEASE'S PAGE (his words 2026-12-05: « met seulement les .exe au téléchargement, pas le code source », « pour le node »:
// that page shows GitHub's « Source code » archives): GitHub silent, the page's own links - the files of the release that
// was the latest when the documentation was published.
// THE WINDOWS APP'S BUTTON TOO (his words 2026-12-13: « Tu la mettras juste au dessus de easyOSC Node »): each box names the GitHub its
// files are on (data-repo; the node's when it says none) and is filled from that one alone.
(function () {
  var asked = {};

  function latest(repo) {
    return asked[repo] = asked[repo] || fetch("https://api.github.com/repos/Armongn/" + repo + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function fill() {
    // easyOSC for Android is on Google Play, not on GitHub: its box is written by docs.py gen (data-play).
    // An older version's box (OLDER VERSIONS, data-older) keeps its own links, never the latest release's.
    document.querySelectorAll(".node-dl:not([data-play]):not([data-older])").forEach(function (box) {
      latest(box.getAttribute("data-repo") || "easyOSCNode").then(function (release) {
        if (!release) return;
        var assets = release.assets || [];
        function file(test) {
          for (var i = 0; i < assets.length; i++) if (test.test(assets[i].name)) return assets[i].browser_download_url;
          return null;
        }
        var links = [[".node-dl-win", file(/\.exe$/i)], [".node-dl-linux-x64", file(/-linux-x64$/)],
                     [".node-dl-linux-arm64", file(/-linux-arm64$/)]];
        links.forEach(function (pair) {
          if (!pair[1]) return;
          box.querySelectorAll(pair[0]).forEach(function (a) { a.href = pair[1]; });
        });
        var version = (release.tag_name || "").replace(/^v/i, "").split(".").slice(0, 3).join(".");
        if (version)
          box.querySelectorAll(".node-dl-version").forEach(function (s) { s.textContent = "V" + version; });
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill);
  else fill();
})();
