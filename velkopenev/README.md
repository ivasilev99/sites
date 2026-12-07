# Velko Penev – CV site

A multi-page personal site plus a one-page CV, in navy (taken from the portrait background) and gold.

Pages (`website/`):
- `index.html` – home: hero, what I do, numbers, recent roles, quote, contact band
- `about.html` – story, education, certificates (PSM I opens in a popup), languages, work outside the office
- `experience.html` – full career timeline, expertise, HR systems
- `approach.html` – four working habits, psychotherapy practice
- `cv.html` – the one-page CV; opening it with `?pdf` scales it to exactly one A4 page
- `contact.html` – email, LinkedIn, CV download and an email panel (Open email / Copy address); no mail server needed

Build:
- Page sources are in `website/_build/pages/*.html`; the shared head, nav, icons and footer are in `website/_build/build.py`.
  Edit a source, then run `python3 website/_build/build.py`. `cv.html` is edited directly.
- `website/_build/cv.sh` renders `website/assets/cv/Velko-Penev-CV.pdf` (public, no phone) from `cv.html` with headless Chrome.
  For the private copy with the phone number: `VELKO_PHONE="+359 ..." website/_build/cv.sh "Velko Penev CV.pdf"`.
  The phone number is never committed.
- Styles: `website/assets/css/site.css` (site) and inline CSS in `cv.html` (CV). Script: `website/assets/js/site.js`.
- Static files only. Hosting is S3 + CloudFront in eu-central-1 (OpenTofu in `website/infra/`):
  `tofu apply` once in `website/infra/`, then `./website/infra/deploy.sh` from this folder. See `website/infra/README.md`.

Photos: Velko's portrait plus two CC0 (public domain) photos of Sofia from Wikimedia Commons, so no credit line is needed:
"Sofia, Bulgaria (Unsplash BniZvM UKq8).jpg" (`sofia-skyline*.jpg`) and "Sofia - Cherni Vrah Boulevard at Filip Kutev Street.jpg" (`sofia-offices*.jpg`).

CV links: every CV heading links to the matching site page; in the PDF the links point to https://d3cu563yeomo7d.cloudfront.net.
