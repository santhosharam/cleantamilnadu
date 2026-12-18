// Downloads the site's photos from Unsplash into src/assets/photos/.
// Run once from the project folder:  npm run photos
// All photos are free to use under the Unsplash License (https://unsplash.com/license).
import { mkdir, writeFile, access } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'photos')

// [file name, Unsplash image, Unsplash page, width to download]
const PHOTOS = [
  ['intro',        'photo-1610093703375-6d8fd641294b', 'SIg-qmg9NHw', 1400],
  ['x-agenda',     'photo-1627931539006-d5c4677e05ea', '-NXNaE9lu6w', 900],
  ['x-contests',   'photo-1524069290683-0457abfe42c3', 'j9jZSqfH5YI', 900],
  ['x-showcase',   'photo-1557804506-669a67965ba0',    'wD1LRb9OeEo', 900],
  ['x-expo',       'photo-1789912621243-40a224863cce', '8rwGHMrIaU8', 900],
  ['x-venue',      'photo-1610902552120-c577dbde88a8', 'dtMxmra_jao', 900],
  ['g-cleanup',    'photo-1617953141905-b27fb1f17d88', 'bWAArZ5M4Ag', 1100],
  ['g-sorting',    'photo-1618477461853-cf6ed80faba5', 'xch7jXAaqqo', 1100],
  ['g-bales',      'photo-1591193686104-fddba4d0e4d8', 'ywVgG0lDbOk', 1100],
  ['g-bins',       'photo-1611284446314-60a58ac0deb9', 'FoG7PKNYjpM', 1100],
  ['g-planters',   'photo-1613592370120-bb4dee6eca1b', 'GgTwJDt6DCI', 1100],
  ['g-compost',    'photo-1492496913980-501348b61469', 'jin4W1HqgL4', 1100],
  ['g-sweeping',   'photo-1613501767902-96cf840115bf', 'iZk4rZAybO8', 1100],
  ['g-boats',      'photo-1621338613162-569877226e04', '2DXkfBWWYRo', 1100],
  ['g-harbour',    'photo-1695660322036-0b84a5252aaa', 'XuvQa_ox71o', 1100],
  ['g-students',   'flagged/photo-1574097656146-0b43b7660cb6', '2eMemvByB-8', 1100],
  ['h-about',      'photo-1572886034137-b77ee990d594', 'OmQEgVfLCQ4', 1400],
  ['h-agenda',     'photo-1587825140708-dfaf72ae4b04', '6vAjp0pscX0', 1400],
  ['h-contests',   'photo-1609252509229-364936a1d1a2', '1KntWz6Hpgc', 1400],
  ['h-showcase',   'photo-1710189605189-9b7e94dc04cb', 'Y5soASXiL7c', 1400],
  ['h-venue',      'photo-1573043712293-2eb70e9e36ea', 'GCeTOmPAGms', 1400],
  ['h-register',   'photo-1524069290683-0457abfe42c3', 'j9jZSqfH5YI', 1400],
  ['c-shortfilm',  'photo-1619099619226-f96e319e3732', 'EuKdScgrGDo', 800],
  ['c-reels',      'photo-1493804714600-6edb1cd93080', '4qGbMEZb56c', 800],
  ['c-cultural',   'flagged/photo-1577604981316-298e453a19dd', 'O_H7BlvtZ8Y', 800],
  ['c-mun',        'photo-1793104842477-da9724be83cb', 'x_CDwNetMVI', 800],
  ['c-idea',       'photo-1758270705067-0d7edee57af0', 'RDBb3JUdOnc', 800],
  ['c-pitch',      'photo-1591115765373-5207764f72e7', 'wMRIcT86SWU', 800],
  ['x-expo2',      'photo-1793904419450-e6af8f436a49', 'zxpbr2BnWB8', 900],
]

const force = process.argv.includes('--force')
await mkdir(OUT, { recursive: true })
let ok = 0, skip = 0, fail = 0
for (const [name, img, page, w] of PHOTOS) {
  const file = join(OUT, `${name}.webp`)
  if (!force) { try { await access(file); skip++; continue } catch {} }
  const url = `https://images.unsplash.com/${img}?w=${w}&q=72&fm=webp&fit=max`
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    await writeFile(file, Buffer.from(await res.arrayBuffer()))
    console.log(`✓ ${name}.webp`); ok++
  } catch (e) {
    console.log(`✗ ${name}: ${e.message}  (photo page: https://unsplash.com/photos/${page})`); fail++
  }
}
const credits = ['# Photo credits', '', 'Photos from Unsplash, used under the Unsplash License (https://unsplash.com/license).', '',
  ...PHOTOS.map(([n, , p]) => `- ${n}.webp: https://unsplash.com/photos/${p}`)].join('\n')
await writeFile(join(OUT, 'CREDITS.md'), credits + '\n')
console.log(`\nDone: ${ok} downloaded, ${skip} already there, ${fail} failed. Photos are in src/assets/photos/.`)
if (fail) process.exitCode = 1
