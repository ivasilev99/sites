# Velko Penev – CV site

A multi-page personal site plus a CV page, in navy (taken from the portrait background) and gold.

Pages (`website/`):
- `index.html` – home: hero, what I do, numbers, recent roles, quote, contact band
- `about.html` – story, education, certificates (PSM I opens in a popup), languages, work outside the office
- `experience.html` – full career timeline, expertise, HR systems
- `approach.html` – four working habits, psychotherapy practice
- `cv.html` – the CV page; opening it with `?pdf` lays it out as the two-page A4 PDF (text 9–11 pt, headings about 19 pt)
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

Photos: Velko's portrait plus two CC0 (public domain) photos from Wikimedia Commons, so no credit line is needed:
"Panorama of Sofia 5.jpg" (`sofia-skyline*.jpg`) and "Geometric office (Unsplash).jpg" (`sofia-offices*.jpg`).

