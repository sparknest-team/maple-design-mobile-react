import assert from 'node:assert/strict'
import test from 'node:test'
import { createGenerator, presetUno } from 'unocss'
import { presetMaple } from '../src/index.ts'

test('generates only its own prefix after another generator has used the base preset', async () => {
  const foreign = await createGenerator({ presets: [presetUno({ prefix: 'c-' })] })
  const foreignCss = await foreign.generate('c-p-12', { preflights: false })
  assert.ok(foreignCss.matched.has('c-p-12'))

  const uno = await createGenerator({ presets: presetMaple() })
  const result = await uno.generate('mp-text-md mp-p-12 mp-container c-text-md c-p-12 c-container', { preflights: false })
  assert.ok(result.matched.has('mp-text-md'))
  assert.ok(result.matched.has('mp-p-12'))
  assert.ok(result.matched.has('mp-container'))
  assert.ok(!result.matched.has('c-text-md'))
  assert.ok(!result.matched.has('c-p-12'))
  assert.ok(!result.matched.has('c-container'))
  assert.match(result.css, /var\(--mp-font-size-md\)/)
})
