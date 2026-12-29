import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { demoReferences } from './catalog.mjs'
import { buildSnapshot } from './snapshots.mjs'

async function connect(t, ...args) {
  const client = new Client({ name: 'maple-react-local-check', version: '1.0.0' })
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [fileURLToPath(new URL('server.mjs', import.meta.url)), ...args],
    }),
  )
  t.after(() => client.close())
  return client
}

test('discover tools, standalone TSX demos, 11 mobile practices, and theme generation over stdio', async (t) => {
  const client = await connect(t)
  const { tools } = await client.listTools()
  assert.deepEqual(
    tools.map((tool) => tool.name).sort(),
    [
      'generate_theme_from_seed',
      'get_component',
      'get_demo',
      'get_practice',
      'search_components',
      'search_practices',
    ],
  )
  const call = (name, args = {}) => client.callTool({ name, arguments: args })

  for (const locale of ['zh-CN', 'en-US']) {
    const search = await call('search_components', { query: 'select', locale })
    assert.match(search.content[0].text, /^select —/m)
    const page = await call('get_component', { component: 'select', locale })
    const refs = demoReferences(page.content[0].text)
    assert.ok(refs.length > 0)
    const multiSource = refs.find((item) => item.includes('MultipleSelection')) ?? refs[0]
    const demo = await call('get_demo', { component: 'select', locale, source: multiSource })
    assert.match(demo.content[0].text, /@maple-design\/ui-react\/select/)
    const themes = await call('get_component', { component: 'themes', locale })
    assert.ok(themes.content[0].text.includes('--mp-sys-popup-border-radius'))
    assert.ok(themes.content[0].text.includes('--mp-internal-*'))
  }

  for (const locale of ['zh-CN', 'en-US']) {
    const all = await call('search_practices', { locale })
    for (const id of [
      'dashboard',
      'list',
      'card',
      'detail',
      'form',
      'result',
      'alarm',
      'approval',
      'warehouse',
      'strategy',
      'schedule',
    ]) {
      assert.ok(all.content[0].text.includes(id + ' —'), `Missing practice ${id} in ${locale}`)
    }
    const form = await call('get_practice', { practice: 'form', locale })
    assert.ok(form.content.some((block) => block.text.includes('ProjectApplication.' + locale + '.tsx')))
  }

  const generated = JSON.parse((await call('generate_theme_from_seed', { primary: '#2563eb' })).content[0].text)
  assert.ok('--mp-sys-color-surface-elevated' in generated)
  assert.ok('--mp-sys-recipe-standard-background-mix' in generated)
  assert.ok(!('--mp-color-bg-1' in generated))

  const snapshot = await buildSnapshot(fileURLToPath(new URL('../../packages/ui/src', import.meta.url)), '0.4.1')
  assert.ok(snapshot.byteLength > 0)
})
