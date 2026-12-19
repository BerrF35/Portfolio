"""
Verification script for my portfolio site.
Checks HTML integrity, logo and favicon files, local asset links,
honest project wording, unique images, and basic CSS/a11y guards.
"""

import os
import re
import sys
from html.parser import HTMLParser

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
PAGES = ['index.html', 'personal.html', 'contact.html', '404.html']


class LinkExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.images = []
        self.scripts = []
        self.styles = []
        self.icons = []

    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        rel = attrs_dict.get('rel', '')
        if tag == 'a' and 'href' in attrs_dict:
            self.links.append(attrs_dict['href'])
        elif tag == 'img' and 'src' in attrs_dict:
            self.images.append(attrs_dict['src'])
        elif tag == 'script' and 'src' in attrs_dict:
            self.scripts.append(attrs_dict['src'])
        elif tag == 'link' and rel == 'stylesheet' and 'href' in attrs_dict:
            self.styles.append(attrs_dict['href'])
        elif tag == 'link' and 'icon' in rel and 'href' in attrs_dict:
            self.icons.append(attrs_dict['href'])


def test_html_files_exist():
    print("--> Checking HTML files, PNG logo, and favicon files...")
    for page in PAGES:
        path = os.path.join(ROOT_DIR, page)
        assert os.path.exists(path), f"Missing page: {page}"
        size = os.path.getsize(path)
        assert size > 500, f"Page {page} is unexpectedly small ({size} bytes)"
        print(f"  [OK] {page} ({size} bytes)")

    for icon_file in ['assets/images/logo.png', 'favicon-32x32.png', 'favicon.ico', 'apple-touch-icon.png', 'favicon.svg']:
        icon_path = os.path.join(ROOT_DIR, icon_file)
        assert os.path.exists(icon_path) and os.path.getsize(icon_path) > 0, f"Missing logo/favicon file: {icon_file}"
    print("  [OK] PNG logo and favicon set present.")


def test_local_assets_and_links():
    print("\n--> Checking local assets, favicons, scripts, and links...")
    for page in PAGES:
        path = os.path.join(ROOT_DIR, page)
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()

        parser = LinkExtractor()
        parser.feed(content)

        assert 'favicon-32x32.png' in parser.icons, f"In {page}: missing PNG favicon link"
        assert 'assets/images/logo.png' in parser.images, f"In {page}: missing header PNG logo"

        for src in parser.images:
            if not src.startswith(('http://', 'https://', 'data:')):
                clean_src = src.split('?')[0]
                img_path = os.path.join(ROOT_DIR, clean_src)
                assert os.path.exists(img_path), f"In {page}: image not found: {clean_src}"
                assert os.path.getsize(img_path) > 0, f"In {page}: image is 0 bytes: {clean_src}"

        for src in parser.scripts:
            if not src.startswith(('http://', 'https://')):
                clean_src = src.split('?')[0]
                script_path = os.path.join(ROOT_DIR, clean_src)
                assert os.path.exists(script_path), f"In {page}: script not found: {clean_src}"

        for href in parser.styles:
            if not href.startswith(('http://', 'https://')):
                clean_href = href.split('?')[0]
                css_path = os.path.join(ROOT_DIR, clean_href)
                assert os.path.exists(css_path), f"In {page}: stylesheet not found: {clean_href}"

        for href in parser.links:
            if not href.startswith(('http://', 'https://', 'mailto:', '#', 'tel:')):
                clean_href = href.split('#')[0].split('?')[0]
                if clean_href:
                    link_path = os.path.join(ROOT_DIR, clean_href)
                    assert os.path.exists(link_path), f"In {page}: broken internal link: {clean_href}"

        print(f"  [OK] {page} verified.")


def test_content_and_honesty():
    print("\n--> Checking factual details and guarding against leftover boilerplate...")
    forbidden_terms = [
        'INSERT MEDIA',
        'visitorCounter.js',
        'SATQuery-AI',
        'github.com/BerrF35/SATQuery',
        'Graduating undergraduate engineer available for full-time',
        'full-time systems engineering positions',
        '200Hz',
        '1024 CPR',
        'Zero external cloud leaks',
        'CGPA',
        '01 /',
        '02 /',
        '03 /',
        'status-badge',
        'status-dot',
        'serif-italic',
        'Plus Jakarta Sans',
        'JetBrains Mono',
        'Instrument Serif',
        'Fraunces',
        'Syne',
        'Space Mono',
        'VERIFIED TRAJECTORY',
        'TRANSMISSION CHANNEL',
        'Modern Web Guidance',
        'Priority #1',
        'Hallmark',
    ]

    for page in PAGES:
        path = os.path.join(ROOT_DIR, page)
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()

        for term in forbidden_terms:
            assert term not in content, f"Forbidden or leftover term '{term}' found in {page}!"

    with open(os.path.join(ROOT_DIR, 'index.html'), 'r', encoding='utf-8') as f:
        index_html = f.read()

    required_index_terms = [
        'Vaarta',
        'vaarta-landing',
        'vaarta-webapp',
        'AutoBot',
        'twelve',
        'WindSim',
        'https://berrf35.github.io/Windsim/',
        'https://berrf35.github.io/3d-room-in-your-browser/',
        'https://berrf35.github.io/speaksafe/',
        'https://github.com/BerrF35/FarmAssist',
        'WebGPU',
        'Atlas',
        'MapLibre',
        '3D Room in Your Browser',
        '88.8%',
        '37 checks',
        'ImpactX 3.0',
        'Third Place Overall',
        'FarmAssist AI',
        'Berry',
        'local-first',
        'Performance Monitor',
        'Summer 2027',
        '2025',
        '2029',
        'id="autobotExplorer"',
        'id="windsimLabCanvas"',
    ]
    for term in required_index_terms:
        assert term.lower() in index_html.lower(), f"Missing expected content '{term}' in index.html"

    print("  [OK] Content accuracy and honesty checks passed.")


def test_clean_text_and_photo_placement():
    print("\n--> Checking visible text formatting and portrait placement...")
    for page in PAGES:
        path = os.path.join(ROOT_DIR, page)
        with open(path, 'r', encoding='utf-8') as f:
            raw = f.read()
        no_scripts = re.sub(r'<(script|style)[^>]*>.*?</\1>', '', raw, flags=re.DOTALL)
        clean_text = re.sub(r'<[^>]+>', ' ', no_scripts)
        for line_num, line in enumerate(clean_text.splitlines(), 1):
            line_str = line.strip()
            if '/' in line_str and not any(k in line_str for k in ['http:', 'https:', '//']):
                assert False, f"In {page}:{line_num}: visible slash '/' found in text: {line_str}"

    with open(os.path.join(ROOT_DIR, 'index.html'), 'r', encoding='utf-8') as f:
        index_content = f.read()
    assert 'portrait_full_body.jpg' not in index_content, "Personal portrait should stay on personal.html only."

    with open(os.path.join(ROOT_DIR, 'personal.html'), 'r', encoding='utf-8') as f:
        personal_content = f.read()
    assert 'portrait_full_body.jpg' in personal_content, "Personal portrait missing from personal.html."
    assert 'Clair Obscur: Expedition 33' in personal_content, "e33.jpg title missing in personal.html."

    print("  [OK] Clean text and portrait placement verified.")


def test_zero_duplicate_images():
    print("\n--> Checking that no project or personal photo is repeated...")
    seen = {}
    shared_brand_marks = {'assets/images/logo.png', 'favicon.svg'}
    for page in PAGES:
        path = os.path.join(ROOT_DIR, page)
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()
        parser = LinkExtractor()
        parser.feed(content)
        for src in parser.images:
            clean_src = src.split('?')[0]
            if clean_src in shared_brand_marks:
                continue
            assert clean_src not in seen, f"Duplicate image '{clean_src}' used in both {seen[clean_src]} and {page}!"
            seen[clean_src] = page
    assert len(seen) >= 10, f"Expected at least 10 unique photos across the site, found {len(seen)}"
    print(f"  [OK] All {len(seen)} photos and visuals are unique.")


def test_styles_and_a11y():
    print("\n--> Checking CSS tokens, accessibility rules, and clean styling...")
    css_path = os.path.join(ROOT_DIR, 'style.css')
    assert os.path.exists(css_path), "style.css missing!"
    with open(css_path, 'r', encoding='utf-8') as f:
        css = f.read()

    assert '--bg: #f7f9fa;' in css, "Missing background token"
    assert '--ink: #1f3038;' in css, "Missing ink token"
    assert '--accent: #0d7480;' in css, "Missing accent token"
    assert 'Stack Sans Headline' in css, "Missing Stack Sans Headline font"
    assert 'Stack Sans Text' in css, "Missing Stack Sans Text font"
    assert 'prefers-reduced-motion' in css, "Missing prefers-reduced-motion support"
    assert ':focus-visible' in css, "Missing :focus-visible rule"
    assert '@view-transition' in css, "Missing cross-document view transition"
    assert 'overflow-x: clip' in css, "Missing overflow-x: clip guard"
    assert '999px' not in css, "Found 999px pill radius in style.css"
    assert 'backdrop-filter' not in css, "Found backdrop-filter in style.css"
    assert 'linear-gradient' not in css, "Found linear-gradient in style.css"
    assert 'radial-gradient' not in css, "Found radial-gradient in style.css"
    assert 'Hallmark' not in css, "Leftover comment found in style.css"

    print("  [OK] CSS tokens and accessibility rules verified.")


if __name__ == '__main__':
    print("==================================================")
    print(" PORTFOLIO SITE VERIFICATION                      ")
    print("==================================================")
    try:
        test_html_files_exist()
        test_local_assets_and_links()
        test_content_and_honesty()
        test_clean_text_and_photo_placement()
        test_zero_duplicate_images()
        test_styles_and_a11y()
        print("\n==================================================")
        print(" ALL CHECKS PASSED (6/6)                          ")
        print("==================================================")
        sys.exit(0)
    except AssertionError as e:
        print(f"\n[FAIL] {e}")
        sys.exit(1)
    except Exception as e:
        print(f"\n[ERROR] {e}")
        sys.exit(2)
