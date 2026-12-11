/**
 * Sherpa Camp edge Worker.
 *
 * - sherpacampellijay.com      public site, served straight from dist/
 * - guest.sherpacampellijay.com guest guide, served from dist/guest/*,
 *   behind a shared guest code, never indexed.
 *
 * The guest HTML in dist/ never contains the Wi-Fi password or the key
 * location. Those live in Worker secrets and are written into the page
 * here, only after the guest code checks out.
 */

interface Env {
  ASSETS: Fetcher;
  PUBLIC_HOST: string;
  GUEST_HOST: string;
  GUEST_CODE?: string;
  WIFI_NAME?: string;
  WIFI_PASSWORD?: string;
  KEY_LOCATION?: string;
  CONCIERGE_PHONE?: string;
  CLICKS?: KVNamespace;
}

const COOKIE = 'sc_guest';
const COOKIE_DAYS = 21;

// Old Lovable URLs that Google already knows about.
const REDIRECTS: Record<string, string> = {
  '/field-notes/When%20the%20Cohuttas%20Turn': '/field-notes/when-the-cohuttas-turn/',
  '/field-notes/When the Cohuttas Turn': '/field-notes/when-the-cohuttas-turn/',
  '/field-notes/the-road-to-sherpa-camp': '/field-notes/riding-from-camp/',
  '/field-notes/Fishing-Holly-Creek': '/field-notes/fishing-holly-creek/',
  '/field-notes/Lake-Conasauga-The-Highest-Water-in-Georgia': '/field-notes/lake-conasauga/',
  // Landing pages on the old site (read off its homepage, 11 Dec 2026).
  '/cohutta-wilderness-cabin': '/the-cabin/',
  '/cabin-near-pinhoti-trail': '/field-notes/riding-from-camp/',
  '/cabin-near-lake-conasauga': '/field-notes/lake-conasauga/',
  '/cabin-near-fort-mountain-state-park': '/the-country/#hiking',
  '/creek-cabin-north-georgia': '/the-cabin/',
  '/cabins-near-chatsworth-ga': '/the-country/#towns',
  '/the-shelf': '/the-cabin/#r06',
};

// The one number the SEO plan watches: clicks on "Check dates" (the Airbnb
// link), split by how the visitor arrived. Counts only, no cookies, no IPs.
const SOURCES = new Set(['search', 'social', 'direct', 'trails', 'other']);
async function countClick(request: Request, env: Env): Promise<Response> {
  let src = 'other', page = '/';
  try {
    const b = (await request.json()) as { src?: string; page?: string };
    if (b.src && SOURCES.has(b.src)) src = b.src;
    if (typeof b.page === 'string' && /^\/[a-z0-9\-\/]{0,80}$/.test(b.page)) page = b.page;
  } catch { /* count it anyway */ }
  const day = new Date().toISOString().slice(0, 10);
  console.log(JSON.stringify({ event: 'check-dates', day, src, page }));
  if (env.CLICKS) {
    const key = `cd:${day}:${src}:${page}`;
    const n = parseInt((await env.CLICKS.get(key)) ?? '0', 10) || 0;
    await env.CLICKS.put(key, String(n + 1), { expirationTtl: 60 * 60 * 24 * 400 });
  }
  return new Response(null, { status: 204 });
}
async function clickSummary(env: Env): Promise<Response> {
  const rows: { day: string; src: string; page: string; n: number }[] = [];
  if (env.CLICKS) {
    let cursor: string | undefined;
    do {
      const l = await env.CLICKS.list({ prefix: 'cd:', cursor });
      for (const k of l.keys) {
        const [, day, src, ...rest] = k.name.split(':');
        rows.push({ day, src, page: rest.join(':'), n: parseInt((await env.CLICKS.get(k.name)) ?? '0', 10) || 0 });
      }
      cursor = l.list_complete ? undefined : l.cursor;
    } while (cursor);
  }
  const total = rows.reduce((a, r) => a + r.n, 0);
  const search = rows.filter((r) => r.src === 'search').reduce((a, r) => a + r.n, 0);
  return new Response(JSON.stringify({ metric: 'Check dates clicks', total, fromSearch: search, rows }, null, 2), { headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store', 'x-robots-tag': NOINDEX } });
}

const NOINDEX = 'noindex, nofollow, noarchive, nosnippet, noimageindex';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    // www -> apex
    if (host === `www.${env.PUBLIC_HOST}`) {
      url.hostname = env.PUBLIC_HOST;
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/e/check-dates' && request.method === 'POST') return countClick(request, env);

    const onGuestHost = host === env.GUEST_HOST || host.startsWith('guest.');

    if (!onGuestHost) {
      // Public host. Old URLs first.
      const legacy = REDIRECTS[url.pathname] ?? REDIRECTS[decodeURIComponent(url.pathname)];
      if (legacy) return Response.redirect(new URL(legacy, url).toString(), 301);

      // On the real domain, /guest/* belongs on the guest subdomain.
      if (url.pathname === '/guest' || url.pathname.startsWith('/guest/')) {
        if (host === env.PUBLIC_HOST) {
          const to = new URL(url);
          to.hostname = env.GUEST_HOST;
          to.pathname = url.pathname.replace(/^\/guest/, '') || '/';
          return Response.redirect(to.toString(), 302);
        }
        // workers.dev / localhost preview: serve the guest area in place.
        return guest(request, env, url, url.pathname.replace(/^\/guest/, '') || '/', '/guest');
      }

      const res = await env.ASSETS.fetch(request);
      // Preview addresses must never be indexed as a duplicate of the real site.
      if (host.endsWith('.workers.dev')) {
        const out = new Response(res.body, res);
        out.headers.set('x-robots-tag', 'noindex');
        return out;
      }
      return res;
    }

    // Guest host.
    return guest(request, env, url, url.pathname, '');
  },
};

async function guest(request: Request, env: Env, url: URL, path: string, base: string): Promise<Response> {
  if (path === '/robots.txt') {
    return stamp(new Response('User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain' } }));
  }

  // Static files the unlock page needs (fonts, css, icons) pass through.
  if (/^\/(_astro|fonts|icons)\//.test(path) || path === '/favicon.svg') {
    return stamp(await env.ASSETS.fetch(new URL(path, url.origin)));
  }

  if (path === '/unlock' && request.method === 'POST') {
    const form = await request.formData();
    const code = String(form.get('code') ?? '').trim().toLowerCase();
    const next = safeNext(String(form.get('next') ?? '/'), base);
    if (env.GUEST_CODE && code === env.GUEST_CODE.trim().toLowerCase()) {
      const token = await tokenFor(env.GUEST_CODE);
      return stamp(
        new Response(null, {
          status: 303,
          headers: {
            location: next,
            'set-cookie': `${COOKIE}=${token}; Path=/; Max-Age=${COOKIE_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`,
          },
        }),
      );
    }
    return unlockPage(env, url, base, next, true);
  }

  if (!(await authed(request, env))) {
    const next = base + path + url.search;
    return unlockPage(env, url, base, next, false);
  }

  if (path === '/clicks') return stamp(await clickSummary(env));

  if (path === '/lock') {
    return stamp(
      new Response(null, {
        status: 303,
        headers: { location: base + '/', 'set-cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` },
      }),
    );
  }

  const assetUrl = new URL('/guest' + (path === '/' ? '/' : path), url.origin);
  assetUrl.search = url.search;
  const res = await env.ASSETS.fetch(new Request(assetUrl, request));
  const out = new Response(res.body, res);
  out.headers.set('cache-control', 'private, no-store');

  if (!(res.headers.get('content-type') ?? '').includes('text/html')) return stamp(out);

  const secrets: Record<string, string | undefined> = {
    'wifi-name': env.WIFI_NAME,
    'wifi-password': env.WIFI_PASSWORD,
    'key-location': env.KEY_LOCATION,
    'concierge-phone': env.CONCIERGE_PHONE,
  };
  const phoneDigits = (env.CONCIERGE_PHONE ?? '').replace(/[^\d+]/g, '');

  const rewriter = new HTMLRewriter()
    .on('[data-secret]', {
      element(el) {
        const key = el.getAttribute('data-secret') ?? '';
        el.setInnerContent(secrets[key] ?? '[not set yet]');
        el.removeAttribute('data-secret');
      },
    })
    .on('a[data-sms]', {
      element(el) {
        if (phoneDigits) el.setAttribute('href', `sms:${phoneDigits}`);
      },
    })
    .on('a[data-tel]', {
      element(el) {
        if (phoneDigits) el.setAttribute('href', `tel:${phoneDigits}`);
      },
    })
    // Links in the guest pages are written as /guest/...; on the guest
    // host they need the prefix stripped.
    .on('a[href^="/guest"]', {
      element(el) {
        if (base === '') el.setAttribute('href', (el.getAttribute('href') ?? '/').replace(/^\/guest/, '') || '/');
      },
    })
    .on('form[action^="/guest"]', {
      element(el) {
        if (base === '') el.setAttribute('action', (el.getAttribute('action') ?? '/').replace(/^\/guest/, '') || '/');
      },
    });

  return stamp(rewriter.transform(out));
}

async function unlockPage(env: Env, url: URL, base: string, next: string, failed: boolean): Promise<Response> {
  const res = await env.ASSETS.fetch(new URL('/guest-unlock/', url.origin));
  const out = new Response(res.body, { status: failed ? 401 : 200, headers: res.headers });
  out.headers.set('cache-control', 'no-store');
  const rewritten = new HTMLRewriter()
    .on('form#unlock', {
      element(el) {
        el.setAttribute('action', base + '/unlock');
      },
    })
    .on('input[name="next"]', {
      element(el) {
        el.setAttribute('value', next);
      },
    })
    .on('[data-failed]', {
      element(el) {
        if (!failed) el.remove();
      },
    })
    .transform(out);
  return stamp(rewritten);
}

function stamp(res: Response): Response {
  const out = new Response(res.body, res);
  out.headers.set('x-robots-tag', NOINDEX);
  out.headers.set('referrer-policy', 'no-referrer');
  out.headers.set('x-frame-options', 'DENY');
  return out;
}

function safeNext(next: string, base: string): string {
  if (!next.startsWith('/') || next.startsWith('//')) return base + '/';
  return next;
}

async function authed(request: Request, env: Env): Promise<boolean> {
  if (!env.GUEST_CODE) return false;
  const cookie = request.headers.get('cookie') ?? '';
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([a-f0-9]+)`));
  if (!match) return false;
  return match[1] === (await tokenFor(env.GUEST_CODE));
}

// Changing GUEST_CODE invalidates every existing cookie.
async function tokenFor(code: string): Promise<string> {
  const data = new TextEncoder().encode(`sherpa-camp:${code.trim().toLowerCase()}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
