import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { randomUUID } from 'node:crypto'
import { brand, shareCard } from '../../lib/og/share'
import { cardTopics } from '../../lib/og/content'

export function getStaticPaths() {
  return cardTopics.map(topic => {
    const card = shareCard(topic)
    return { params: { image: card.image }, props: card }
  })
}

type Props = ReturnType<typeof shareCard>

// Only use the server-generated path. Astro and Workers Builds can preserve this cache across builds.
export async function GET({ props: { image, hash, data } }: { props: Props }) {
  const file = `node_modules/.astro/og/${image}.${hash}.png`
  let png = await readFile(file).catch(error => {
    if (error.code !== 'ENOENT') throw error
  })
  if (!png || png.subarray(-8, -4).toString() !== 'IEND') {
    const [{ default: sharp }, { render }] = await Promise.all([import('sharp'), import('../../lib/og/templates')])
    const svg = render(data, brand)
    png = await sharp(Buffer.from(svg), { density: 144 })
      .resize(1200, 630).removeAlpha().png().toBuffer()
    await mkdir(dirname(file), { recursive: true })
    const tmp = file + '.' + randomUUID()
    await writeFile(tmp, png)
    await rename(tmp, file)
  }
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
