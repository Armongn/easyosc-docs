"""A LANGUAGE OF THE APP THE SITE DOES NOT HAVE YET, LED TO ANOTHER (his words 2026-12-01: « sauf le breton qui renverra sur le
français pour le moment »). mkdocs.yml's extra.language_redirects {from: to}: after the build, every page of <to> also stands at
/<from>/..., a small page that sends to its <to> twin at once - the app opens /<from>/ (or one of its pages) for that language
(Services/Docs asks the site first) and lands on <to>'s. Nothing is built for <from> otherwise; the menu does not list it."""
import os

PAGE = """<!doctype html>
<html lang="{to}"><head><meta charset="utf-8">
<title>easyOSC</title>
<link rel="canonical" href="{target}">
<meta http-equiv="refresh" content="0; url={target}">
<script>location.replace({target_js} + location.hash);</script>
</head><body><a href="{target}">{target}</a></body></html>
"""


def on_post_build(config, **_):
    redirects = (config.get("extra") or {}).get("language_redirects") or {}
    site = config["site_dir"]
    for source, to in redirects.items():
        root = os.path.join(site, to)
        if not os.path.isdir(root):
            continue
        count = 0
        for folder, _, files in os.walk(root):
            if "index.html" not in files:
                continue
            rel = os.path.relpath(folder, root).replace("\\", "/")
            depth = 0 if rel == "." else rel.count("/") + 1
            # From /<source>/<rel>/ to /<to>/<rel>/: up to the site's root, then down again.
            target = "../" * (depth + 1) + to + "/" + ("" if rel == "." else rel + "/")
            out = os.path.join(site, source, "" if rel == "." else rel)
            os.makedirs(out, exist_ok=True)
            with open(os.path.join(out, "index.html"), "w", encoding="utf-8", newline="\n") as f:
                f.write(PAGE.format(to=to, target=target, target_js='"' + target + '"'))
            count += 1
        print(f"language_redirects: /{source}/ -> /{to}/, {count} pages")
