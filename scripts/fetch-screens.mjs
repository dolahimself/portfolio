// Downloads app screenshots referenced in case-study frontmatter into public/, so the site
// serves its own copies instead of hotlinking the store. Safe to re-run: existing files are skipped.
//
//   bun run screens          # download missing screens
//   bun run screens --force  # download everything again
//
// It looks for frontmatter entries like (on one line or several):
//   - { src: '/screens/omnipay/1.webp', remote: 'https://…/600x0w.webp', alt: '…', caption: '…' }
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = join(root, 'src/content/case-studies')
const force = process.argv.includes('--force')

const pairs = []
for (const file of await readdir(contentDir)) {
  if (!file.endsWith('.mdx')) continue
  const text = await readFile(join(contentDir, file), 'utf8')
  for (const match of text.matchAll(/src:\s*'(\/screens\/[^']+)'[^}]*?remote:\s*'([^']+)'/g)) {
    pairs.push({ src: match[1], remote: match[2] })
  }
}

let downloaded = 0
let skipped = 0
const failed = []
for (const { src, remote } of pairs) {
  const target = join(root, 'public', src)
  if (!force && existsSync(target)) {
    skipped++
    continue
  }
  try {
    const res = await fetch(remote)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, Buffer.from(await res.arrayBuffer()))
    downloaded++
    console.log(`✓ ${src}`)
  } catch (error) {
    failed.push(src)
    console.error(`✗ ${src}: ${error.message}`)
  }
}

console.log(`\n${downloaded} downloaded, ${skipped} already there, ${failed.length} failed.`)
if (failed.length) process.exit(1)
