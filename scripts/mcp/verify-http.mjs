import assert from 'node:assert/strict'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import { demoReferences } from './catalog.mjs'

const [url, requestedVersion] = process.argv.slice(2)
if (!url) {
  throw new Error('Usage: node verify-http.mjs <MCP URL> [exact Maple React version]')
}
const client = new Client({ name: 'maple-react-smoke-test', version: '1.0.0' })
try {
  await client.connect(new StreamableHTTPClientTransport(new URL(url)))
  const { tools } = await client.listTools()
  for (const name of [
    'list_versions',
    'search_practices',
    'get_practice',
    'search_components',
    'get_component',
    'get_demo',
    'generate_theme_from_seed',
  ]) {
    assert.ok(
      tools.some((tool) => tool.name === name),
      'Missing ' + name,
    )
  }
  async function call(name, args) {
    const result = await client.callTool({ name, arguments: args })
    assert.ok(!result.isError, result.content[0].text)
    return result.content[0].text
  }
  const theme = JSON.parse(await call('generate_theme_from_seed', { primary: '#2d6cdf', radius: 'lg' }))
  assert.equal(theme['--mp-sys-color-action-primary'], '#2d6cdf')

  const versionReport = JSON.parse(await call('list_versions', {}))
  assert.equal(versionReport.package, '@maple-design/ui-react')
  const available = versionReport.releases.map((entry) => entry.version)
  if (!requestedVersion && available.length === 0) {
    console.log('MCP connected; waiting for the first published snapshot.')
  } else {
    const version = requestedVersion ?? available[0]
    assert.ok(available.includes(version), 'Available versions: ' + available.join(', '))
    for (const locale of ['zh-CN', 'en-US']) {
      const args = { component: 'select', locale, version }
      const page = await call('get_component', args)
      const [source] = demoReferences(page)
      assert.ok(source, 'Missing Select demo')
      const demo = await call('get_demo', { ...args, source })
      assert.match(demo, /@maple-design\/ui-react/)
      const practices = await call('search_practices', { version, locale })
      assert.match(practices, /\bform —/)
      console.log(version, locale, source, 'OK')
    }
  }
} finally {
  await client.close()
}
