import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { parseHTML } from 'linkedom'
import { expect, it } from 'vitest'
import { SUPPORTED_LOCALES } from '../shared/site'
import { canonical, pages, route } from '../src/lib/site'

it('shares one English image per topic across translated pages and all metadata', () => {
  const images = new Map<string, string>()
  for (const { lang, topic } of pages) {
    const file = route(lang, topic) || 'index'
    const html = readFileSync('dist/' + file + '.html', 'utf8')
    const { document } = parseHTML(html.slice(0, html.indexOf('</head>')) + '</head></html>')
    function meta(key: string) {
      const attr = key.startsWith('og:') ? 'property' : 'name'
      const tags = document.querySelectorAll(`meta[${attr}="${key}"]`)
      expect(tags, file + ' ' + key).toHaveLength(1)
      return tags[0].getAttribute('content')!
    }
    const url = canonical(lang, topic)
    const path = (topic.includes('/') ? topic : 'index') + '.png'
    const image = meta('og:image')
    expect(image.split('?')[0], file).toBe(canonical('en', 'og/' + path))
    expect(image).toMatch(/\?v=[a-f0-9]{16}$/)
    if (images.has(path)) expect(image).toBe(images.get(path))
    images.set(path, image)
    expect(meta('robots')).toContain('max-image-preview:large')
    expect(meta('og:url')).toBe(url)
    expect(meta('og:locale').split('_')[0]).toBe(lang)
    const alternates = Array.from(document.querySelectorAll('meta[property="og:locale:alternate"]'),
      tag => tag.getAttribute('content')!.split('_')[0])
    expect(alternates).toEqual(SUPPORTED_LOCALES.filter(locale => locale !== lang))
    expect(meta('og:image:type')).toBe('image/png')
    expect([meta('og:image:width'), meta('og:image:height')]).toEqual(['1200', '630'])
    const alt = meta('og:image:alt')
    expect(alt).toBeTruthy()
    expect(alt).not.toMatch(/\{topic\}|2027/)
    expect(meta('twitter:card')).toBe('summary_large_image')
    expect(meta('twitter:image')).toBe(image)
    expect(meta('twitter:image:alt')).toBe(alt)
    expect(meta('twitter:title')).toBe(meta('og:title'))
    expect(meta('twitter:description')).toBe(meta('og:description'))
    const schema = Array.from(document.querySelectorAll('script[type="application/ld+json"]'),
      script => JSON.parse(script.textContent!))
    expect(schema[0]).toMatchObject({
      url, isAccessibleForFree: true, inLanguage: lang,
      primaryImageOfPage: { contentUrl: image, caption: alt, width: 1200, height: 630, inLanguage: 'en' },
    })
    if (topic) {
      expect(schema[1].image).toBe(image)
      expect(schema[0].breadcrumb).toEqual({ '@id': schema[2]['@id'] })
    }
    if (!topic) expect(schema[0].encoding.map((pdf: { encodingFormat: string }) => pdf.encodingFormat))
      .toEqual(['application/pdf', 'application/pdf'])
  }

  const files = readdirSync('dist/og', { recursive: true, encoding: 'utf8' }).filter(f => f.endsWith('.png'))
  expect(files.sort()).toEqual([...images.keys()].sort())
  const hashes = new Set<string>()
  for (const file of files) {
    const png = readFileSync('dist/og/' + file)
    expect(png.subarray(0, 8).toString('hex'), file).toBe('89504e470d0a1a0a')
    expect([png.readUInt32BE(16), png.readUInt32BE(20)], file).toEqual([1200, 630])
    expect(png.subarray(-8, -4).toString(), file).toBe('IEND')
    hashes.add(createHash('sha256').update(png).digest('hex'))
  }
  expect(hashes.size).toBe(files.length)
})
