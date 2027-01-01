"""THE SEARCH IN THE PAGE'S LANGUAGE ALONE, ITS ANSWERS SHORT (his words 2026-12-12, verbatim: « pour la doc, dans le moteur de recherche,
n'afficher que les resultats dans la langue en cours », « et faire les resultats plus synthétiques, pas des gros pavés de texte pour chaque
topic »): the languages' plugin makes one index of every page in every language. It is cut here, once the site is built, into one a
language - search/search_index.<code>.json, what the page asks for (overrides/main.html) - a third of the size; and each answer's text
is one plain paragraph - no list, no picture -, shown on two lines at most (stylesheets/extra.css). Every word stays searchable."""
import html
import json
import os
import re

from mkdocs.plugins import event_priority


def headings(docs):
    """Every table's first row as the index has it - « Setting What it does » -, read in the pages."""
    rows = set()
    for folder, _, files in os.walk(docs):
        for name in files:
            if name.endswith(".md"):
                lines = open(os.path.join(folder, name), encoding="utf-8").read().splitlines()
                rows.update(" ".join(c.strip(" *`") for c in row.strip(" |").split("|")).strip()
                            for row, under in zip(lines, lines[1:]) if re.match(r"^\|[\s:|-]+\|$", under.strip()))
    return sorted((r for r in rows if len(r) > 5), key=len, reverse=True)


def short(text, rows):
    """A section's text as one plain paragraph: the line every tip and tutorial starts with left out, a table without its headings."""
    text = re.sub(r"^\s*<p>(Tip|Tutorial|Astuce|Tutoriel|Consejo|ヒント|チュートリアル)</p>\s*<p>.*?</p>", "", text, flags=re.S)
    text = html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", re.sub(r"</(li|p|pre)>", " ", text))).strip())
    for row in rows:
        text = text.replace(row + " ", "", 1) if text.startswith(row) else text
    return "<p>%s</p>" % html.escape(text, quote=False) if text else ""


@event_priority(-200)   # after the languages' plugin has put its index together (-100)
def on_post_build(config, **_):
    path = os.path.join(config["site_dir"], "search", "search_index.json")
    if not os.path.exists(path):
        return
    with open(path, encoding="utf-8") as f:
        index = json.load(f)
    languages = [code for code in index["config"]["lang"] if code != "en"]

    def language(doc):
        first = doc["location"].split("/", 1)[0]
        return first if first in languages else "en"

    rows = headings(config["docs_dir"])
    for doc in index["docs"]:
        doc["text"] = short(doc["text"], rows)
    for doc, after in zip(index["docs"], index["docs"][1:]):
        if not doc["text"] and after["location"].startswith(doc["location"] + "#"):
            doc["text"] = after["text"]   # a page whose text starts under its title: its first words
    for code in ["en"] + languages:
        alone = {"config": {**index["config"], "lang": [code]}, "docs": [d for d in index["docs"] if language(d) == code]}
        with open(os.path.join(config["site_dir"], "search", "search_index.%s.json" % code), "w", encoding="utf-8") as f:
            json.dump(alone, f, ensure_ascii=False, separators=(",", ":"))
