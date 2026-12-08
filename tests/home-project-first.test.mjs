import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

test('the home page introduces the research identity before featured projects', async () => {
  const content = await readFile('index.html', 'utf8')
  const container = content.indexOf('<div class="taoson-home">')
  assert.ok(container >= 0)

  const home = content.slice(container)
  const hero = home.indexOf('<section class="home-hero"')
  const research = home.indexOf('<section class="home-research-overview"')
  const featured = home.indexOf('<section class="home-work home-work-first"')

  assert.ok(hero >= 0, 'The homepage must introduce the personal research identity')
  assert.ok(research > hero, 'The research agenda must follow the identity introduction')
  assert.ok(featured > research, 'Featured projects must follow the research agenda')
  assert.match(content, /<h1 id="home-title">/)
  assert.match(content, /<h2 id="selected-work-heading">/)
  assert.match(content, /include selected-work\.html/)
  assert.match(content, /01\. Foundation Models/)
  assert.match(content, /02\. Physical AI/)
  assert.match(content, /03\. Autonomous Agent Systems &amp; Recursive Self-Improvement/)
  assert.match(content, /04\. AI for Science &amp; AI for AI/)
  assert.ok(content.includes("'/projects/#physical-ai'"))
})
