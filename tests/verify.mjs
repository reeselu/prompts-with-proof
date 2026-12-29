import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { posix as path } from 'node:path'

const root = new URL('../', import.meta.url)
const read = name => readFileSync(new URL(name, root), 'utf8').replace(/\r\n/g, '\n')
const cases = readdirSync(new URL('cases/', root)).filter(n => n.endsWith('.md')).map(n => 'cases/' + n)
const docs = [...readdirSync(root).filter(n => n.endsWith('.md')), ...cases]
const links = md => [...md.matchAll(/\[[^\]\n]+\]\(([^)\s]+)\)/g)].map(m => m[1])
const pins = name => links(read(name)).filter(l => l.startsWith('https:'))
const outputs = name => read('cases/' + name + '.md').split(/^## (?:Short|Detailed|Fabric) prompt output\n/gm)
  .slice(1).map(part => part.split('\n## ')[0].trim())

test('Every local Markdown link and collection anchor resolves', () => {
  for (const doc of docs) {
    for (const url of links(read(doc))) {
      if (url.startsWith('https:')) continue
      const [target, id] = url.split('#')
      const file = target ? path.join(path.dirname(doc), target) : doc
      assert.ok(docs.includes(file), doc + ' -> ' + url)
      if (id) assert.ok(read(file).includes('id="' + id + '"'), doc + ' -> ' + url)
    }
  }
})

test('Both indexes point to the same 32 distinct source entries at pinned revisions', () => {
  const list = pins('COLLECTION.md')
  assert.equal(list.length, 32)
  assert.equal(new Set(list).size, list.length)
  assert.deepEqual(list, pins('COLLECTION.zh-CN.md'))
  for (const file of docs) {
    for (const url of pins(file)) {
      assert.match(url, /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/blob\/[a-f0-9]{40}\/[\w./-]+(?:\?plain=1#L\d+-L\d+)?$/)
    }
  }
})

test('Each case has a shared input, two answers, a Chinese adaptation and matching verdicts', () => {
  const en = read('README.md')
  const zh = read('README.zh-CN.md')
  const count = { Short: 0, Detailed: 0, Tie: 0 }
  for (const file of cases) {
    const md = read(file)
    assert.ok(md.includes('## Same input for both prompts'))
    assert.ok(md.includes('中文提示词'))
    assert.ok(md.includes('## Where this can fail'))
    const pair = outputs(path.basename(file, '.md'))
    assert.equal(pair.length, 2)
    assert.ok(pair.every(text => text.length > 40))
    assert.notEqual(pair[0], pair[1])
    const verdict = md.match(/\*\* · (Short|Detailed|Tie)\b/)[1]
    const translation = { Short: '短版', Detailed: '长版', Tie: '平手' }[verdict]
    assert.ok(en.includes('](' + file + ') | ' + verdict + ' |'))
    assert.ok(zh.includes('](' + file + ') | ' + translation + ' |'))
    count[verdict]++
  }
  assert.deepEqual(count, { Short: 3, Detailed: 1, Tie: 4 })
  for (const home of [en, zh]) {
    assert.deepEqual([...home.matchAll(/\*\*(\d+)\*\*/g)].map(m => +m[1]), Object.values(count))
  }
})

test('The two scenes have six lines and both headline pairs fit the brief', () => {
  for (const scene of outputs('last-bus')) assert.equal(scene.split('\n').length, 6)
  for (const text of outputs('headline')) {
    const parts = text.split('\n\n')
    assert.equal(parts.length, 2)
    assert.ok(parts[0].split(/\s+/).length <= 8)
    assert.ok(parts[1].split(/\s+/).length <= 20)
  }
})

test('Conversion rose overall but fell within both channels and at the original mix', () => {
  const input = read('cases/conversion.md').split('## Same input for both prompts')[1].split('**What')[0]
  const pairs = [...input.matchAll(/(\d+)\/(\d+)/g)].map(m => [+m[1], +m[2]])
  assert.equal(pairs.length, 4)
  const [[a,b],[c,d],[e,f],[g,h]] = pairs
  const percent = n => Math.round(n * 1000) / 10 + '%'
  const rates = [(a+c)/(b+d), (e+g)/(f+h), (b*e/f + d*g/h)/(b+d)]
  assert.ok(e/f < a/b && g/h < c/d)
  assert.ok(rates[2] < rates[0] && rates[0] < rates[1])
  for (const result of outputs('conversion')) {
    for (const rate of rates) assert.ok(result.includes(percent(rate)))
  }
})

// Keep the published code example and fixture in sync without executing Markdown.
function fixture(repaired) {
  let latest = 0
  const frames = []
  const render = data => frames.push(data)
  let resolve
  const fetchResults = () => new Promise(done => { resolve = done })
  async function changed(q) {
    if (!q) { render([]); return; }
    const ticket = ++latest;
    const data = await fetchResults(q);
    if (ticket === latest) render(data);
  }
  async function fixed(q) {
    const ticket = ++latest;
    if (!q) { render([]); return; }
    const data = await fetchResults(q);
    if (ticket === latest) render(data);
  }
  const normalize = text => text.replace(/\s+/g, ' ')
  assert.ok(normalize(read('cases/stale-results.md')).includes(normalize(changed.toString())))
  return { edit: repaired ? fixed : changed, frames, finish: value => resolve(value) }
}

test('Clearing a search invalidates the pending response only after the repair', async () => {
  for (const repaired of [false, true]) {
    const { edit, frames, finish } = fixture(repaired)
    const pending = edit('cats')
    await edit('')
    assert.deepEqual(frames, [[]])
    finish(['cats'])
    await pending
    assert.deepEqual(frames, repaired ? [[]] : [[], ['cats']])
  }
})
