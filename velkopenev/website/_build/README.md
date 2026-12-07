# Site generator

All page content lives in `build.mjs` (roles, expertise, certificates, education),
taken from Velko's resume. Edit it, then run:

    cd website && node _build/build.mjs

It writes `index.html` (About), `experience/` and `education/`. Shared styles and
scripts are in `site/` (`site.css` from Ivan's site with a navy/amber palette,
`velko.css` for the few additions).

## CV

`cv.html` is the source of the CV PDF. Render both copies with:

    VELKO_PHONE="+359 ..." website/_build/cv.sh [full-copy.pdf]   # phone only from the env, never committed

Public copy (no phone) goes to `assets/cv/Velko-Penev-CV.pdf`; the full copy
(with phone) to the given path.
