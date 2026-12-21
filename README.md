# Manglisi.VIP — Cottage Tati

Static website for **Cottage Tati** — a cosy mountain cottage for rent in Manglisi (Trialeti, Georgia), one hour drive from Tbilisi.

🌲 5★ on Google Maps
📞 contact owner · WhatsApp · Viber
📍 Manglisi, Tetritskaro, Kvemo Kartli, Georgia

## Stack

Plain static site — no build step required, no framework. Just HTML, CSS, vanilla JS.

- HTML5 + semantic markup
- CSS variables, custom properties, animations
- Vanilla JS (lightbox, language menu, theme)
- Inline SVG (logo, icons, flags, animated background)
- Home page in 10 languages, each a real static page: `/` (EN), `/ru/`, `/ka/`, `/uk/`, `/be/`, `/az/`, `/hy/`, `/de/`, `/fr/`, `/es/`
- Multilingual blog with hreflang
- Open Graph PNG previews
- JSON-LD structured data (LodgingBusiness)
- Sitemap + robots.txt + manifest.json

## Structure

```
/
├── index.html              # English home page AND the template for the language pages (keeps data-i18n marks)
├── 404.html                # Custom 404
├── sitemap.xml             # 70+ URLs across all languages
├── robots.txt
├── manifest.json
├── humans.txt
├── .htaccess               # Apache config (gzip, cache, security headers)
│
├── assets/
│   ├── style.css           # Single stylesheet (design tokens, light + dark)
│   ├── i18n.js             # Home page texts, 10 languages (build source, not loaded by the browser)
│   ├── app.js              # Home page logic (language menu, theme, gallery)
│   ├── theme.js            # Light/dark switch for blog and 404 pages
│   ├── favicon.svg         # Mark: house with a pine
│   ├── logo.svg            # Brand logo (light bg)
│   ├── logo-light.svg      # Brand logo (dark bg)
│   ├── blog/               # Text-free illustrations, one per article (SVG)
│   └── og/                 # Social previews (1200×630)
│       ├── og-main.png
│       └── <lang>/<article>.jpg   # one per article and language
│
├── img/
│   └── cottage-01..09.jpg  # Property photos (+ -900.webp versions for the page)
│
└── blog/
    ├── index.html          # RU blog index
    ├── <article>.html      # 9 RU articles
    ├── en/  ka/  uk/  be/  az/  hy/
    │   ├── index.html
    │   └── <article>.html  # 9 articles per language
```

## Home page in every language

The language pages are generated, do not edit `<lang>/index.html` by hand.

1. Change the layout in `index.html` (English; elements carry `data-i18n` / `data-i18n-attr` marks) or the texts in `assets/i18n.js` and `assets/i18n-seo.js` (titles, descriptions, photo descriptions).
2. Run `node d:/Works/tools/manglisi-build-home.mjs` — it rewrites `index.html`, the nine `<lang>/index.html` pages (title, description, canonical, hreflang, Open Graph, schema.org with FAQ) and `sitemap.xml`.
3. Previews for social networks: `node d:/Works/tools/manglisi-art/build-og.mjs home`.
4. Check: `python -m http.server 8765` in this folder, then `node d:/Works/tools/manglisi-smoke.mjs`.
5. After deploy tell the search engines: `node d:/Works/tools/manglisi-indexnow.mjs` (the 32-character `.txt` file in the root is the IndexNow key, keep it).

`/` sends a visitor to their language once (saved choice, then browser language); search robots stay on the English page. `llms.txt` holds the facts for AI assistants — keep it in step with the site.

## Local preview

No build step. Just serve the folder:

```sh
python -m http.server 8000
# open http://localhost:8000
```

Or open `index.html` directly in a browser (most things work via `file://` because all SVG sprites are inlined).

## Deploy

The site is fully static. Deploy options:

- **GitHub Pages** — push to `main`, enable Pages in repo settings
- **Netlify / Vercel** — drag-and-drop the folder
- **Cloudflare Pages** — connect the repo
- **Apache / nginx** — upload to `public_html`. Apache config is in `.htaccess`.

Set custom domain `manglisi.vip` in your hosting settings.

## License

Content (texts, photos) © Tati Gelashvili. All rights reserved.
Source code is provided as-is for the property owner.
