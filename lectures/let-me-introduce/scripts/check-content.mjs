import assert from 'node:assert/strict'
import { readFile, mkdir, writeFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import { parseSync } from '@slidev/parser'

const { slides } = parseSync(await readFile('slides.md', 'utf8'), 'slides.md')
const head = slides[0].frontmatter
assert.equal(head.routerMode, 'hash')
assert.equal(head.aspectRatio, '16/9')
assert.equal(head.canvasWidth, 980)
assert.equal(head.fonts.provider, 'none')
assert.equal(head.colorSchema, 'light')

const scenes = ['opening', 'context', 'life', 'hobbies', 'career', 'interests', 'philosophy', 'family', 'closing']
assert.equal(slides.length, scenes.length, 'Expected all nine personal scenes')
const aliases = slides.map((slide, i) => {
  const alias = i ? 'intro-' + String(i + 1).padStart(2, '0') : 'intro-cover'
  assert.equal(slide.frontmatter.routeAlias, alias)
  assert.equal(slide.frontmatter.class, 'cinema-slide')
  assert(slide.content.includes('<CinemaScene kind="' + scenes[i] + '"'))
  return alias
})
assert.equal(slides[6].frontmatter.clicks, 1, 'Philosophy has one reversible reveal')
const data = JSON.parse(await readFile('content/intro-data.json', 'utf8'))
for (const field of ['name', 'birthPlace', 'currentResidence', 'familySummary', 'closingMessage', 'profilePhoto']) {
  assert.equal(typeof data[field], 'string', field)
}
assert(Number.isInteger(data.age) && data.age >= 0)
async function localImage(path) {
  assert.equal(typeof path, 'string')
  if (!path) return
  assert(path.split('/').every(part => part && part !== '.' && part !== '..' && !/[\\:#?%\x00-\x1f]/.test(part)), 'Use course-local image paths')
  await access(resolve('public', path))
}
await localImage(data.profilePhoto)
for (const field of ['lifeTimeline', 'hobbies', 'careerTimeline', 'interests', 'philosophy', 'familyPhotos']) {
  assert(Array.isArray(data[field]), field + ' must be a list')
}
assert(data.lifeTimeline.length > 1)
assert.equal(data.lifeTimeline[0].age, 0)
assert.equal(data.lifeTimeline.at(-1).age, data.age)
let previousAge = -1
for (const entry of data.lifeTimeline) {
  assert(Number.isInteger(entry.age) && entry.age > previousAge && entry.age <= data.age, 'Life milestones must increase through the current age')
  previousAge = entry.age
  for (const key of ['title', 'detail']) assert.equal(typeof entry[key], 'string')
}
for (const entry of data.careerTimeline) {
  for (const key of ['title', 'period', 'role', 'detail']) assert.equal(typeof entry[key], 'string')
  assert(Array.isArray(entry.focus) && entry.focus.every(text => typeof text === 'string'))
}
for (const field of ['hobbies', 'familyPhotos']) {
  for (const entry of data[field]) {
    for (const key of ['title', 'detail', 'alt']) assert.equal(typeof entry[key], 'string')
    await localImage(entry.image)
  }
}
assert.equal(data.interests.length, 4, 'The interest network has four positions')
for (const entry of data.interests) {
  assert.equal(typeof entry.title, 'string')
  assert.equal(typeof entry.detail, 'string')
}
assert.equal(data.philosophy.length, 2)
for (const entry of data.philosophy) {
  assert.equal(typeof entry.keyword, 'string')
  assert.equal(typeof entry.note, 'string')
}
await mkdir('output', { recursive: true })
await writeFile('output/content-report.json', JSON.stringify({ total: slides.length, aliases }, null, 2))
console.log('PASS: 9 ordered scenes, 0–' + data.age + ' timeline, editable personal content and local images')
