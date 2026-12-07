# velkopenev

| Folder | What |
|---|---|
| [`website/`](website/) | Velko Penev's CV site: static pages, generator (`website/_build/`) and AWS hosting (`website/infra/`, S3 + CloudFront in Frankfurt). Same structure as `ivan-vasilev-cv-site`. |

Run it locally:

```bash
cd website && python3 -m http.server 8091
```

Rebuild pages: `cd website && node _build/build.mjs`
Rebuild the CV PDF: `VELKO_PHONE="+359 ..." website/_build/cv.sh "<path for the copy with phone>.pdf"` (the phone is never committed; without `VELKO_PHONE` only the public copy is rendered).
