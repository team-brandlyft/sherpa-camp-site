import { notes } from '../data/notes';
const base = 'https://sherpacampellijay.com';
export function GET() {
  const paths = ['/', '/the-cabin/', '/the-country/', '/field-guide/', '/field-notes/', '/before-you-come/', '/your-hosts/', ...notes.map((n) => `/field-notes/${n.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml' } });
}
