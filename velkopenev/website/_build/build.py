#!/usr/bin/env python3
"""Builds the site pages from _build/pages/*.html into website/*.html.

Each page file starts with a block of `key: value` lines and a line `---`,
then the page body (everything between the header and the footer).
The shared head, header, icon sprite and footer live here, so every page matches.
Run: python3 _build/build.py
"""
import html, pathlib, re

WEB = pathlib.Path(__file__).resolve().parent.parent
PAGES = WEB / "_build" / "pages"

NAV = [("index.html", "Home"), ("about.html", "About"), ("experience.html", "Experience"),
       ("approach.html", "Approach"), ("cv.html", "CV"), ("contact.html", "Contact")]

cv = (WEB / "cv.html").read_text()
SPRITE = re.search(r'<svg width="0" height="0".*?</svg>', cv, re.S).group(0)
EXTRA = """  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
  <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/></symbol>
  <symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></symbol>
  <symbol id="i-scale" viewBox="0 0 24 24"><path d="M12 4v16M7 20h10M5 8h14M5 8l-3 6h6zM19 8l-3 6h6z"/></symbol>
  <symbol id="i-seed" viewBox="0 0 24 24"><path d="M12 21v-8M12 13c0-4 3-7 8-7 0 4-3 7-8 7zM12 15c0-3-2.5-5.5-7-5.5 0 3 2.5 5.5 7 5.5z"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></symbol>
  <symbol id="i-book" viewBox="0 0 24 24"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5c-.8 0-1.5-.7-1.5-1.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/></symbol>
  <symbol id="i-file" viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></symbol>
  <symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></symbol>
  <symbol id="i-flag" viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></symbol>
</svg>"""
SPRITE = SPRITE.replace("</svg>", EXTRA)

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#0f2536">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Oswald:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
{sprite}
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="Velko Penev, home">
      <span class="brand__mark" aria-hidden="true">V<b>P</b></span>
      <span class="brand__name">Velko <b>Penev</b></span>
    </a>
    <button class="menu-btn" type="button" aria-controls="nav" aria-expanded="false" aria-label="Open menu"><svg class="i"><use href="#i-menu"/></svg></button>
    <nav class="nav" id="nav" aria-label="Main">
      <ul class="nav__links">
{links}
      </ul>
      <a class="btn btn--gold" href="assets/cv/Velko-Penev-CV.pdf" download><svg class="i"><use href="#i-download"/></svg>Download CV</a>
    </nav>
  </div>
</header>
<main id="main">
"""

FOOT = """</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="footer__top">
      <div class="footer__about">
        <a class="brand" href="index.html" aria-label="Velko Penev, home">
          <span class="brand__mark" aria-hidden="true">V<b>P</b></span>
          <span class="brand__name">Velko <b>Penev</b></span>
        </a>
        <p>Senior HR Business Partner in Sofia. Psychologist by training, recruiter by trade, partner to engineering and product leaders since 2018.</p>
      </div>
      <div>
        <h3>Pages</h3>
        <ul>
          <li><a href="about.html">About</a></li>
          <li><a href="experience.html">Experience</a></li>
          <li><a href="approach.html">Approach</a></li>
          <li><a href="cv.html">CV</a></li>
        </ul>
      </div>
      <div>
        <h3>Contact</h3>
        <ul>
          <li><a href="mailto:velko_penev@abv.bg"><svg class="i"><use href="#i-mail"/></svg>velko_penev@abv.bg</a></li>
          <li><a href="https://www.linkedin.com/in/velko-penev-b3218897/" rel="noopener" target="_blank"><svg class="i"><use href="#i-link"/></svg>LinkedIn</a></li>
          <li><span><svg class="i"><use href="#i-pin"/></svg>Sofia, Bulgaria</span></li>
        </ul>
      </div>
      <div>
        <h3>Portfolio</h3>
        <ul>
          <li><a href="cv.html"><svg class="i"><use href="#i-file"/></svg>View the CV</a></li>
          <li><a href="assets/cv/Velko-Penev-CV.pdf" download><svg class="i"><use href="#i-download"/></svg>Download PDF</a></li>
          <li><a href="assets/img/psm-i-large.png" data-lightbox aria-haspopup="dialog" data-alt="Professional Scrum Master I certificate issued to Velko Penev"><svg class="i"><use href="#i-award"/></svg>PSM I certificate</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <span>&copy; <span data-year>2026</span> Velko Penev</span>
      <span>Photos: <a href="https://commons.wikimedia.org/wiki/File:Sofia_skyline_3.jpg" rel="noopener">Sofia skyline</a> by Luca Volpi, CC BY-SA 2.0 &middot; <a href="https://commons.wikimedia.org/wiki/File:BPS_B05.jpg" rel="noopener">Business Park Sofia</a> by TerraKatya, CC BY-SA 4.0</span>
    </div>
  </div>
</footer>
<script src="assets/js/site.js" defer></script>
</body>
</html>
"""

for src in sorted(PAGES.glob("*.html")):
    raw = src.read_text()
    meta_txt, body = raw.split("\n---\n", 1)
    meta = dict(l.split(": ", 1) for l in meta_txt.strip().splitlines())
    current = ' aria-current="page"'
    links = "\n".join(
        f'        <li><a href="{h}"{current if h == src.name else ""}>{n}</a></li>' for h, n in NAV)
    out = HEAD.format(title=html.escape(meta["title"]), desc=html.escape(meta["desc"]), sprite=SPRITE, links=links)
    (WEB / src.name).write_text(out + body.strip("\n") + "\n" + FOOT)
    print("built", src.name)
