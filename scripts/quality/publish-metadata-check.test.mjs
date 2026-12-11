import assert from 'node:assert/strict'
import test from 'node:test'
import { evaluateManifests } from './publish-metadata-check.mjs'

test('validates public package repository directory and publishConfig', () => {
  const ok = evaluateManifests({
    expectedRepo: 'sparknest-team/maple-design-mobile-react',
    entries: [
      { dir: 'packages/shared', manifest: { name: '@maple-design/shared-react', private: true } },
      {
        dir: 'packages/ui',
        manifest: {
          name: '@maple-design/ui-react',
          publishConfig: { access: 'public' },
          repository: { type: 'git', url: 'git+https://github.com/sparknest-team/maple-design-mobile-react.git', directory: 'packages/ui' },
        },
      },
    ],
  })
  assert.deepEqual(ok, { problems: [], checked: 1, skipped: 1 })
})
