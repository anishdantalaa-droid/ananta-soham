# The Ananta Soham: website

The editorial portfolio and enquiry site for The Ananta Soham, a design-led wedding and events studio in Hyderabad, founded by Anuhya and Sonu Reddy.

It's a static site built with [Astro](https://astro.build). It needs no server or database and can be hosted free on Vercel, Netlify or Cloudflare Pages.

## Pages

| Route | What it is |
|---|---|
| `/` | Home: the monogram, studio name and brand line beside the outdoor mandap, then selected work, services, the promise and enquiry actions |
| `/portfolio` | All eleven galleries, one entry for each portfolio page (PDF pages 5–15) |
| `/portfolio/<gallery>` | A featured photograph and four detail shots in the portfolio's collage rhythm, with a keyboard-accessible lightbox |
| `/studio` | The founders' story (PDF p. 3), grouped services (p. 4), the celebrations the studio designs, and the promise (p. 16) |
| `/contact` | Get in touch (p. 17): call and WhatsApp for each co-founder, email, Instagram and the enquiry form |

## Edit everything in one file

`src/data/site.ts` holds the brand line, domain, phone numbers, email, Instagram, enquiry settings, services, gallery titles, captions, alt text and the home page's choices. Pages read from it, so most changes never touch layout code.

- **Replace a photo:** save the original over `src/assets/portfolio/<file>.jpg`, keeping the name, then rebuild. `docs/ASSET-MAP.md` lists which PDF page and image each file came from.
- **Hide a gallery:** set `published: false`.
- **Change the hero or selected work:** edit `HOME` at the bottom of the file.
- **Replace the logo with original vector or PNG artwork:** overwrite `src/assets/brand/monogram-*.png` and `wordmark-*.png`. The ivory files are used on wine sections and the wine files on cream.

## Run it

Use Node 22.23.4 or newer (Astro 7 requires it). Check with `node -v`.

```bash
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # production build into dist/
npm run preview    # serves dist/ at http://localhost:4321
npm run check      # after a build: every link, image and alt text resolves
```

The first build takes about 3–4 minutes because it encodes every photo as AVIF, WebP and JPEG at several sizes. Later builds reuse the cache and take seconds.

## Deploy

**Vercel (recommended).** Push this folder to a GitHub repository, then import it at vercel.com/new. Vercel detects Astro, so leave the defaults: build command `npm run build`, output directory `dist`. Under the project's **Settings › Domains**, add the registered domain and set the DNS records Vercel shows at the domain registrar.

**Netlify / Cloudflare Pages.** Use build command `npm run build` and publish directory `dist`.

## Still needed before launch

| Setting | Where | Value |
|---|---|---|
| Registered domain | `SITE.domain` in `src/data/site.ts` | e.g. `'https://theanantasoham.com'` (with https://, no trailing slash). This turns on canonical URLs, absolute social-sharing image links and the sitemap URL in robots.txt |
| Enquiry form endpoint | `SITE.enquiry.endpoint` | Until set, the form opens the visitor's email app addressed to theanantasoham@gmail.com (labelled on the page), and WhatsApp is offered too. To receive submissions directly, create a free form at formspree.io and paste its URL, e.g. `'https://formspree.io/f/abcdwxyz'`. Alternatives: `'https://formsubmit.co/ajax/theanantasoham@gmail.com'` (no signup; confirm the first email it sends), or Web3Forms (`'https://api.web3forms.com/submit'` plus `accessKey`) |
| WhatsApp recipient for the form | `SITE.enquiry.whatsappTo` | Currently Anuhya's number |
| Photo confirmations | `docs/ASSET-MAP.md` | Confirm which screenshot-sourced photos are the studio's own work (especially page 14), and that families named on welcome signs are happy to appear |
| DNS | at the domain registrar | Point the domain at the host (Vercel shows the exact records) |

## Built in

- Responsive AVIF, WebP and JPEG images with lazy loading, plus descriptive alt text and captions for every photograph
- A lightbox that opens on Enter or click, moves with ← and → or a swipe, closes on Esc, and returns focus to the photograph you opened
- Reduced-motion support: the reveal animations and zoom transitions switch off
- Page titles, descriptions, Open Graph and Twitter cards, a per-gallery sharing image, LocalBusiness JSON-LD, a favicon set, robots.txt and sitemap.xml
- Text contrast of 6.9:1 or better on every colour pair (WCAG AA, and AAA for most)
- Fonts are self-hosted (Cormorant Garamond and DM Sans via Fontsource), with no Google Fonts request
