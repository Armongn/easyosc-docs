"""THE FRENCH TUTORIALS' VIDEOS IN THE SIDE MENU (the doc 2.0.1, item 70; his note of 2026-12-16, verbatim: « Check
docVideoTutorialsInMenuFR.jpg and add thoses items in the French version into the side menu Under a video section »).

A section « Vidéos » at the end of TUTORIELS, in French alone (the videos speak French): its links are the rows of the
« En vidéo » table of tutorials/index.fr.md - one list, written once, in that page.
"""
import io
import os
import re

from mkdocs.structure.nav import Link, Section

ROW = re.compile(r"^\|\s*\[([^\]]+)\]\((https?://[^)\s]+)\)\s*\|")


def _videos(docs_dir):
    """The (title, link) of each row of the page's « En vidéo » table, in its order."""
    path = os.path.join(docs_dir, "tutorials", "index.fr.md")
    found, inside = [], False
    with io.open(path, "r", encoding="utf-8") as f:
        for line in f:
            if line.startswith("## "):
                inside = line.startswith("## En vidéo")
                continue
            m = ROW.match(line) if inside else None
            if m:
                found.append((m.group(1), m.group(2)))
    return found


def on_nav(nav, config, files):
    i18n = config.plugins.get("i18n")
    if getattr(i18n, "current_language", None) != "fr":
        return nav
    for item in nav.items:
        if isinstance(item, Section) and item.title in ("Tutorials", "Tutoriels"):
            links = [Link(title, url) for title, url in _videos(config["docs_dir"])]
            if not links:
                return nav
            videos = Section("Vidéos", links)
            for link in links:
                link.parent = videos
            videos.parent = item
            item.children.append(videos)
            break
    return nav
