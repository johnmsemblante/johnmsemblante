"""Check the README's local references and the repository's SVG and WebP assets."""

import base64
from html.parser import HTMLParser
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree


ROOT = Path(__file__).resolve().parents[1]
SVG = "{http://www.w3.org/2000/svg}"
FORBIDDEN = {"script", "foreignobject", "iframe", "object", "embed", "a", "animate", "set"}
errors = []


def require(condition, message):
    if not condition:
        raise ValueError(message)


def webp_size(data):
    require(
        len(data) >= 30 and data[:4] == b"RIFF" and data[8:12] == b"WEBP"
        and int.from_bytes(data[4:8], "little") == len(data) - 8,
        "invalid WebP container",
    )
    kind = data[12:16]
    if kind == b"VP8 ":
        require(data[23:26] == b"\x9d\x01\x2a", "invalid VP8 frame")
        return tuple(int.from_bytes(data[i:i+2], "little") & 0x3FFF for i in (26, 28))
    if kind == b"VP8L":
        require(data[20] == 0x2F, "invalid lossless WebP frame")
        dimensions = int.from_bytes(data[21:25], "little")
        return (dimensions & 0x3FFF) + 1, ((dimensions >> 14) & 0x3FFF) + 1
    require(kind == b"VP8X", "unknown WebP frame")
    return tuple(int.from_bytes(data[i:i+3], "little") + 1 for i in (24, 27))


def validate_webp(data):
    width, height = webp_size(data)
    require(1 <= width <= 1440 and 1 <= height <= 1440, "WebP dimensions exceed the profile asset limit")
    require(len(data) <= 150_000, "WebP exceeds 150 kB")


def validate_svg(path):
    data = path.read_bytes()
    require(len(data) <= 200_000, "SVG exceeds 200 kB")
    require(not re.search(rb"<!\s*(?:DOCTYPE|ENTITY)", data, flags=re.I), "unexpected XML declaration")
    root = ElementTree.fromstring(data)
    require(root.tag == SVG + "svg", "SVG root or namespace is missing")
    view = root.get("viewBox", "").split()
    require(len(view) == 4 and all(float(size) > 0 for size in view[2:]), "invalid viewBox")

    if path.parent.name != "icons":
        require(root.get("width") == view[2] and root.get("height") == view[3], "SVG dimensions differ from its viewBox")
        require(root.find(SVG + "title") is not None, "accessible SVG title is missing")

    ids = set()
    references = []
    for element in root.iter():
        tag = element.tag.rsplit("}", 1)[-1].lower()
        require(tag not in FORBIDDEN, "unsupported SVG element " + tag)
        identifier = element.get("id")
        if identifier:
            require(identifier not in ids, "duplicate SVG id " + identifier)
            ids.add(identifier)
        for attribute, value in element.attrib.items():
            name = attribute.rsplit("}", 1)[-1].lower()
            require(not name.startswith("on"), "unexpected SVG event handler")
            if name == "href":
                if value.startswith("#"):
                    references.append(value[1:])
                else:
                    prefix = "data:image/webp;base64,"
                    require(tag == "image" and value.startswith(prefix), "external or unsupported SVG image")
                    validate_webp(base64.b64decode(value[len(prefix):], validate=True))
            for url in re.findall(r"url\(\s*['\"]?([^'\"\s)]+)", value):
                require(url.startswith("#"), "external SVG reference")
                references.append(url[1:])
    require(set(references) <= ids, "SVG references missing ids " + ", ".join(sorted(set(references) - ids)))


class ReadmeParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []
        self.links = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "img":
            source = values.get("src", "")
            require("alt" in values and (values["alt"].strip() or source.endswith("-icon.svg")),
                    "README image is missing alt text")
            self.images.append(source)
        if tag == "source":
            require(values.get("media"), "README picture source has no media condition")
            self.images.append(values.get("srcset", ""))
        if tag == "a":
            self.links.append(values.get("href", ""))


def validate_readme():
    parser = ReadmeParser()
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    parser.feed(readme)
    for reference in parser.images:
        url = urlsplit(reference)
        path = (ROOT / unquote(url.path)).resolve()
        require(not url.scheme and not url.netloc and path.is_relative_to(ROOT / "assets")
                and path.is_file(), "README image is missing or outside assets: " + reference)
    markdown_links = re.findall(r"\[[^\]]+\]\(([^)\s]+)\)", readme)
    for reference in parser.links + markdown_links:
        url = urlsplit(reference)
        require(url.scheme == "https" and url.hostname in {"github.com", "johnsemblante.com"},
                "unexpected README link: " + reference)
    require(len(set(parser.images)) >= 29, "README is missing component or theme images")
    return len(set(parser.images))


def run():
    asset_dir = ROOT / "assets"
    graphics = sorted([*asset_dir.rglob("*.svg"), *asset_dir.rglob("*.webp")])
    for asset in graphics:
        try:
            if asset.suffix == ".svg":
                validate_svg(asset)
            else:
                validate_webp(asset.read_bytes())
        except (ValueError, ElementTree.ParseError) as error:
            errors.append(str(asset.relative_to(ROOT)) + ": " + str(error))
    try:
        image_count = validate_readme()
    except ValueError as error:
        errors.append("README.md: " + str(error))
    if errors:
        sys.exit("\n".join(errors))
    print(f"Validated {len(graphics)} SVG/WebP assets and {image_count} unique README images.")


if __name__ == "__main__":
    run()
