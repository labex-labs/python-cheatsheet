import { createRequire } from 'node:module'
import { openSync, type Font } from 'fontkit'
import { icons } from '@iconify-json/logos'

const resolve = createRequire(import.meta.url).resolve
const font = openSync(resolve('@fontsource/dm-sans/files/dm-sans-latin-800-normal.woff')) as Font

// Outline only the title glyphs so the result is independent of system fonts.
function line(value: string, y: number, size: number, tint?: string) {
  const { glyphs, positions } = font.layout(value)
  let advance = 0
  const tracking = .045 * font.unitsPerEm
  const paths = glyphs.map((glyph, i) => {
    if (!glyph.id) throw Error('Missing OG glyph in ' + value)
    const { xOffset, yOffset, xAdvance } = positions[i]
    const x = advance + xOffset
    advance += xAdvance - tracking
    return `<path transform="translate(${x} ${yOffset})" d="${glyph.path.toSVG()}"/>`
  })
  const scale = Math.min(size / font.unitsPerEm, 712 / (advance + tracking))
  if (!value || scale * font.unitsPerEm < 64) throw Error('OG title does not fit: ' + value)
  const width = (advance + tracking) * scale
  const highlight = tint ? `<path transform="translate(72 ${y - 4}) scale(${width / 300} 1.45)"
    fill="${tint}" d="M0 1Q94 -7 216 -3Q267 -3 301 1L296 13Q132 6 3 17Z"/>` : ''
  return `${highlight}<g fill="#19291f" transform="translate(68 ${y}) scale(${scale} ${-scale})">${paths.join('')}</g>`
}

export function title(lines: string[], tint: string) {
  if (lines.length === 1) return line(lines[0], 398, 188, tint)
  return line(lines[0], 308, 148) + line(lines[1], 458, 138, tint)
}

export function icon(key: string, x: number, y: number, size: number) {
  const mark = icons.icons[key]
  if (!mark) return ''
  const w = mark.width ?? icons.width ?? 16, h = mark.height ?? icons.height ?? 16
  if (w > h * 2) return ''
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 ${w} ${h}">${mark.body}</svg>`
}

export function cover(brand: string, content: string) {
  return `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="12" cy="12" r="1.5" fill="#c9d6c7"/>
      </pattern>
      <linearGradient id="paper" x2="1" y2=".75">
        <stop stop-color="#fdfcf7"/><stop offset="1" stop-color="#eff5eb"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#paper)"/>
    <rect width="1200" height="630" fill="url(#dots)" opacity=".42"/>
    <g transform="translate(72 56) scale(1.7)">${brand}</g>
    ${content}
  </svg>`
}
