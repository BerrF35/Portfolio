"""
Automated Verification Suite for Jaijitesh Suryaprakash's Portfolio
Checks:
- HTML existence and link/asset integrity
- Custom architectural favicon suite (SVG, PNG, ICO, Apple Touch)
- Editorial integrity (no unverified metrics, no private repo leaks, no CGPA, honest availability)
- Visual system tokens, accessibility, and anti-slop guarantees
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
    print("--> Checking HTML files and custom favicon suite...")
    for page in PAGES:
        path = os.path.join(ROOT_DIR, page)
        assert os.path.exists(path), f"Missing page: {page}"
        size = os.path.getsize(path)
        assert size > 500, f"Page {page} appears suspiciously small ({size} bytes)"
        print(f"  [OK] {page} ({size} bytes)")

    for icon_file in ['favicon.svg', 'favicon-32x32.png', 'favicon.ico', 'apple-touch-icon.png']:
        icon_path = os.path.join(ROOT_DIR, icon_file)
        assert os.path.exists(icon_path) and os.path.getsize(icon_path) > 0, f"Missing favicon asset: {icon_file}"
    print("  [OK] Custom JS architectural favicon suite present.")


def test_local_assets_and_links():
    print("\n--> Checking local asset links, favicons, scripts, and internal targets...")
    for page in PAGES:
        path = os.path.join(ROOT_DIR, page)
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()

        parser = LinkExtractor()
        parser.feed(content)

        assert 'favicon.svg' in parser.icons, f"In {page}: missing SVG favicon link"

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
                    assert os.path.exists(link_path), f"In {page}: internal link broken: {clean_href}"

        print(f"  [OK] {page} assets, favicons, styles, scripts, and local links verified.")


def test_editorial_integrity():
    print("\n--> Verifying editorial accuracy, honesty constraints, and zero AI tropes...")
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
    ]

    for page in PAGES:
        path = os.path.join(ROOT_DIR, page)
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()

        for term in forbidden_terms:
            assert term not in content, f"Forbidden or outdated term '{term}' found in {page}!"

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
        assert term.lower() in index_html.lower(), f"Missing required content '{term}' in index.html"

    print("  [OK] All verified identity, experience, project, and honesty checks passed.")


def test_zero_visible_slashes_and_photo_placement():
    print("\n--> Checking zero visible slashes in text nodes and archive portrait placement...")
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
    assert 'portrait_full_body.jpg' not in index_content, "Personal portrait must remain in archive only!"

    with open(os.path.join(ROOT_DIR, 'personal.html'), 'r', encoding='utf-8') as f:
        personal_content = f.read()
    assert 'portrait_full_body.jpg' in personal_content, "Personal portrait missing from personal.html!"
    assert 'Clair Obscur: Expedition 33' in personal_content, "e33.jpg must be accurately titled in personal.html!"

    print("  [OK] Clean typography and accurate media placement verified.")


def test_zero_duplicate_images():
    print("\n--> Checking that no photo or plate is repeated across pages or sections...")
    seen = {}
    for page in PAGES:
        path = os.path.join(ROOT_DIR, page)
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()
        parser = LinkExtractor()
        parser.feed(content)
        for src in parser.images:
            clean_src = src.split('?')[0]
            if clean_src == 'favicon.svg':
                continue
            assert clean_src not in seen, f"Duplicate image '{clean_src}' used in both {seen[clean_src]} and {page}!"
            seen[clean_src] = page
    assert len(seen) >= 10, f"Expected at least 10 unique images across portfolio, found {len(seen)}"
    print(f"  [OK] All {len(seen)} portfolio photos and studio visuals are 100% unique (zero duplicates).")


def test_design_system_and_a11y():
    print("\n--> Checking Frost & Slate design tokens, accessibility, and anti-slop rules...")
    css_path = os.path.join(ROOT_DIR, 'style.css')
    assert os.path.exists(css_path), "style.css missing!"
    with open(css_path, 'r', encoding='utf-8') as f:
        css = f.read()

    assert '--bg: #f7f9fa;' in css, "Missing Frost ground token"
    assert '--ink: #1f3038;' in css, "Missing Slate ink token"
    assert '--accent: #0d7480;' in css, "Missing instrument teal accent token"
    assert 'Stack Sans Headline' in css, "Missing Stack Sans Headline font token"
    assert 'Stack Sans Text' in css, "Missing Stack Sans Text font token"
    assert 'prefers-reduced-motion' in css, "Missing prefers-reduced-motion support"
    assert ':focus-visible' in css, "Missing :focus-visible outline rule"
    assert '@view-transition' in css, "Missing Modern Web Guidance cross-document view transition"
    assert 'overflow-x: clip' in css, "Missing overflow-x: clip responsive guard"
    assert '999px' not in css, "Found forbidden 999px pill radius in style.css!"
    assert 'backdrop-filter' not in css, "Found forbidden glassmorphic backdrop-filter in style.css!"
    assert 'linear-gradient' not in css, "Found forbidden CSS gradient in style.css!"
    assert 'radial-gradient' not in css, "Found forbidden radial-gradient in style.css!"

    print("  [OK] Frost & Slate tokens, typography, modern CSS features, and anti-slop rules verified.")


if __name__ == '__main__':
    print("==================================================")
    print(" JAIJITESH SURYAPRAKASH PORTFOLIO VERIFICATION    ")
    print("==================================================")
    try:
        test_html_files_exist()
        test_local_assets_and_links()
        test_editorial_integrity()
        test_zero_visible_slashes_and_photo_placement()
        test_zero_duplicate_images()
        test_design_system_and_a11y()
        print("\n==================================================")
        print(" ALL VERIFICATION CHECKS PASSED (6/6 TEST SUITES) ")
        print("==================================================")
        sys.exit(0)
    except AssertionError as e:
        print(f"\n[FAIL] Assertion failed: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"\n[ERROR] Unexpected error: {e}")
        sys.exit(2)
