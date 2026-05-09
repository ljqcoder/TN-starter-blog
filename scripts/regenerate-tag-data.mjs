/**
 * Regenerate app/tag-data.json from data/blog frontmatter.
 * Run: node scripts/regenerate-tag-data.mjs
 */
import { readFileSync, writeFileSync, readdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { slug } from 'github-slugger'
import matter from 'gray-matter'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const blogDir = join(root, 'data', 'blog')

function getAllMdxFiles(dir, files = []) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, name.name)
    if (name.isDirectory()) getAllMdxFiles(full, files)
    else if (name.name.endsWith('.mdx') || name.name.endsWith('.md')) files.push(full)
  }
  return files
}

const tagCount = {}
const files = getAllMdxFiles(blogDir)

for (const file of files) {
  const raw = readFileSync(file, 'utf8')
  const { data } = matter(raw)
  if (data.draft === true) continue
  if (!data.tags || !Array.isArray(data.tags)) continue
  for (const tag of data.tags) {
    const key = slug(tag)
    tagCount[key] = (tagCount[key] || 0) + 1
  }
}

const outPath = join(root, 'app', 'tag-data.json')
writeFileSync(outPath, JSON.stringify(tagCount, null, 2) + '\n')
console.log('Written', outPath)
console.log('Tags:', Object.keys(tagCount).join(', '))
