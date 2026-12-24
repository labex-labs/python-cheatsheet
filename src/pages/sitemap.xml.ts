import { SUPPORTED_LOCALES } from '../../shared/site'
import { modifiedTime } from '../lib/modified'
import { pages, canonical } from '../lib/site'

export function GET() {
  const entries = pages.map(({ lang, topic }) => {
    const date = modifiedTime(lang, topic)
    const links = SUPPORTED_LOCALES.map(locale =>
      `    <xhtml:link rel="alternate" hreflang="${locale}" href="${canonical(locale, topic)}" />`
    )
    links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${canonical('en', topic)}" />`)
    return `  <url>
    <loc>${canonical(lang, topic)}</loc>${date ? `\n    <lastmod>${date}</lastmod>` : ''}
${links.join('\n')}
  </url>`
  })
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>`, { headers: { 'Content-Type': 'application/xml' } })
}
