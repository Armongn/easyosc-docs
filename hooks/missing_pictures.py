"""A PICTURE NOT TAKEN YET (tools/docs_shots.py, on the emulator) is left out of its page at the build, and said as a WARNING:
the published site never shows a broken image, and `mkdocs build --strict` still stops on it. Pages are written before their
pictures (2026-11-30, his « push the doc » with the elements' pictures still to take)."""
import logging
import posixpath
import re

log = logging.getLogger("mkdocs.hooks.missing_pictures")
# A picture, or a picture inside a link to itself ([![...](a.webp)](a.webp) - a click opens it full size): left out whole.
IMAGE = re.compile(r"\[!\[[^\]]*\]\(([^)\s]+)\)(\{[^}]*\})?\]\([^)\s]+\)|!\[[^\]]*\]\(([^)\s]+)\)(\{[^}]*\})?")


def on_page_markdown(markdown, page, config, files):
    base = posixpath.dirname(page.file.src_uri)

    def keep(m):
        link = m.group(1) or m.group(3)
        if link.startswith(("http:", "https:", "data:")):
            return m.group(0)
        target = posixpath.normpath(posixpath.join(base, link))
        if files.get_file_from_path(target) is not None:
            return m.group(0)
        log.warning("%s: picture not taken yet, left out: %s", page.file.src_uri, target)
        return ""

    return IMAGE.sub(keep, markdown)
