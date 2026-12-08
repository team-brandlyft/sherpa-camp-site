# Sherpa Camp site

Astro (fully static) served by one Cloudflare Worker with Workers Static Assets.

| Host | What it serves |
| --- | --- |
| `sherpacampellijay.com` | Public site: home, The Country, Field Notes, Before You Come |
| `www.sherpacampellijay.com` | 301 to the apex |
| `guest.sherpacampellijay.com` | Guest guide, behind a shared guide code, never indexed |

On `*.workers.dev` or localhost the guest guide lives at `/guest/`.

## How the guest guide stays private

- Every guest response carries `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex`, every guest page has a `noindex` meta tag, and `guest.` serves `robots.txt` with `Disallow: /`.
- Nothing opens without the guide code. A correct code sets an HttpOnly cookie for 21 days. Changing `GUEST_CODE` logs every phone out.
- The Wi-Fi name and password, the key location and the text line are **not in the code or the build**. They are Worker secrets, written into the page by the Worker only after the code checks out. Change them in the Cloudflare dashboard (Workers > sherpa-camp-site > Settings > Variables and secrets) and they update instantly, no rebuild.
- On the public domain, `/guest/*` redirects to the guest subdomain.

Suggested use: put the guide link and code in the day-of Welcome message, next to the key note, and print a QR code for the shelf copy.

Personalized link: `https://guest.sherpacampellijay.com/?name=The%20Harper%20family&in=2026-12-12&out=2026-12-14`
makes the Camp tab count down to that stay. `/link` (inside the guide) builds these.

## Commands

```sh
npm install
cp .dev.vars.example .dev.vars   # local secrets, code "holly"
npm run dev        # Astro dev server, public pages only, no gate
npm run preview    # build + wrangler dev, full Worker with the gate
npm run deploy     # build + wrangler deploy
```

First deploy, from a machine logged into Cloudflare (`npx wrangler login`):

```sh
npm run deploy
npx wrangler secret put GUEST_CODE
npx wrangler secret put WIFI_NAME
npx wrangler secret put WIFI_PASSWORD
npx wrangler secret put KEY_LOCATION
npx wrangler secret put CONCIERGE_PHONE
```

## Editing content

- Facts, address, check-in time, rating, map pin: `src/data/site.ts`
- Photos: drop files in `public/photos/` and set `src` in `photos` in `src/data/site.ts`
- Field notes: `src/data/notes.ts`
- Guest picks, day plans, field notebook, checkout list: `src/data/guest.ts`
- Anything in `[brackets]` (highlighted yellow on the page) is unconfirmed.

## Old URLs

The Lovable field-note URLs 301 to the new slugs (see `REDIRECTS` in `worker/index.ts`).

## Going live on the real domain

Not done yet; needs Javi's go-ahead.

1. Add `sherpacampellijay.com` to Cloudflare and switch nameservers at the registrar. Copy over every existing DNS record first, especially MX/email records and the Google Search Console TXT verification.
2. Uncomment `routes` in `wrangler.jsonc` and deploy. Cloudflare creates the DNS records and certificates for the three hostnames.
3. Turn off the Lovable custom domain.
4. In Search Console, resubmit `https://sherpacampellijay.com/sitemap.xml`.
