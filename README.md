# Site broderie — static site

A plain HTML/CSS/JS site (no build, no framework) for an embroidery / textile creator.
Content is in French.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page (v2): contact-first hero, gallery, services, steps, Instagram, FAQ, final contact block |
| `carte.html` | Share page: the contact card as a hanging clothing tag (add to contacts, share, copy) |
| `composants.html` | Component library C01–C24 with Keep / Maybe / No voting and "copy my selection" |
| `v1/` | The first four proposals (Atelier, Épure, Bohème, Carte), kept for reference |
| `config.js` | **All content**: name, tagline, contacts, availability badge, services, steps, FAQ, gallery, Instagram posts |
| `assets/brand.css` | **Brand**: fonts + 7 colour palettes (`craie` default, `indigo`, `lin`, `sauge`, `encre`, `poudre`, `nuit`) |
| `assets/components.css` / `components.js` | The C01–C24 components (each block is labelled with its number) |
| `assets/site.js` | Fills the pages from `config.js` (no need to touch) |
| `mentions-legales.html` | French legal notice – fill in the highlighted fields (required by law in France) |
| `images/` | Put her photos here (JPG/WebP, ~1600 px wide max, ideally < 400 KB each) |
| `images/exemples/` | **Stand-in photos** from Wikimedia Commons (CC BY / CC BY-SA), credited automatically on the legal page via `credit`/`source` in `config.js`. Replace them with her own work before going live, then delete the folder |

## Preview

Open `index.html` in a browser, or serve the folder (some browsers restrict local scripts):

```
python3 -m http.server 8000
```

## Adapting to the future brand

- Colours: edit a palette in `assets/brand.css` (or add a new one) and set `palette` in `config.js`.
- Fonts: change the Google Fonts `@import` and the `--font-*` variables in `assets/brand.css`.
  For strict GDPR, self-host the fonts instead of loading them from Google.
- Logo: drop the file in `images/` and set `logo: "images/logo.svg"` in `config.js`.

## Texts for robots (search engines that do not run scripts)

`index.html` holds a hand-written copy of the main texts and links from `config.js` (name, job line, presentation,
services, town, phone, WhatsApp, Instagram). On screen `config.js` always wins; the copy is what a robot without
JavaScript reads. **When one of those values changes in `config.js`, change it in `index.html` too.**

## Logo and link previews

- The logo is made of separate pieces in `images/logo/`: `fleur.svg` (the sunflower with a button heart), `bouton.svg`
  (the button alone, used in front of section titles and as list mark), `favicon.svg` (simplified flower for small sizes).
- `logo` in `config.js` puts the flower in the header and on the card; `nomLogo` writes the name like the logo
  (first part upright, second part italic in the thread colour). Empty `logo` to fall back to the cross-stitch letter.
- Tab and phone icons: `favicon-48.png`, `favicon.svg`, `apple-touch-icon.png`.
- Link previews (WhatsApp, Messenger, SMS…): the `og:` tags in the `<head>` of `index.html` and `carte.html`, with the
  image `images/logo/partage.jpg` (1200 × 630). **The site's address is hard-coded in those tags**: replace
  `https://tomblancdev.github.io/site-broderie/` in both files if the site moves to its own domain name.

## Instagram

- The "Suivre sur Instagram" button just links to the account: always works, no cookies.
- To show posts on the site, paste post URLs in `instagramPosts` in `config.js`. They load only after
  the visitor clicks (Instagram's official embed sets Meta cookies, so we ask first).
- An automatic, always-up-to-date feed needs either the Instagram Graph API (professional account +
  token renewal) or a third-party widget (Behold, LightWidget, SnapWidget…). Not included, to keep it simple.

## Going live

1. Delete `composants.html` and `v1/`, and remove the components that were not kept.
2. In `config.js`, set `apercu: false` (hides the colour switcher).
3. Fill in `mentions-legales.html`.
4. Host for free on Netlify (drag & drop the folder), Cloudflare Pages or GitHub Pages; a domain
   name (e.g. `atelier-xxx.fr`) costs about 10 €/year.
