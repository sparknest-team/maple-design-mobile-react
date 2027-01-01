import { access, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { build } from 'vite'
import uiBuild from '../../packages/ui/ui-build.config.mjs'

const uiRoot = path.resolve('packages/ui')
const esRoot = path.join(uiRoot, 'es')
const pkg = JSON.parse(await readFile(path.join(uiRoot, 'package.json'), 'utf8'))

const nonDefaultSentinels = [
  ['fa-IR', 'انتخاب تاریخ'],
  ['ja-JP', '日付を選択'],
  ['zh-TW/zh-HK', '搜尋歷史'],
  ['en-US', 'Omitted breadcrumb items'],
  ['en-US', 'Local location mode active'],
]

const nonDefaultChunkPattern =
  /(?:^|\/)(?!locale-provider-)(?:locale\/(?:index\.js|(?:en-us|fa-ir|ja-jp|zh-tw|zh-hk)\/)|(?:locale|en-US|fa-IR|ja-JP|zh-TW|zh-HK|en-us|fa-ir|ja-jp|zh-tw|zh-hk)-[A-Za-z0-9_-]+\.js$)/

const lightweightEntries = ['button', 'empty', 'alert', 'tag', 'badge', 'space', 'locale-provider']
const heavyZhSentinels = [
  ['datePickerMonthDict', '十一月'],
  ['map.noSdkTips', '当前处于本地选点模式'],
  ['upload.drag', '将文件拖拽到此处'],
]

async function bundleEntry(entryFile, rootDir) {
  const out = await build({
    configFile: false,
    root: rootDir,
    logLevel: 'silent',
    build: {
      write: false,
      minify: false,
      lib: {
        entry: entryFile,
        formats: ['es'],
        fileName: 'bundle',
      },
      rollupOptions: {
        external: [/^react(?:-dom)?(?:\/|$)/, /^@sparknest\/map-core(?:\/|$)/],
      },
    },
  })
  const result = Array.isArray(out) ? out[0] : out
  const chunks = result.output.filter((item) => item.type === 'chunk')
  const code = chunks.map((chunk) => chunk.code).join('\n')
  const moduleIds = chunks.flatMap((chunk) =>
    (chunk.moduleIds ?? []).map((id) => path.relative(esRoot, id).replaceAll('\\', '/')),
  )
  return { code, moduleIds }
}

const singleEntries = [...uiBuild.components, 'locale-provider']
for (const entry of singleEntries) {
  await access(path.join(esRoot, entry, 'index.js'))
}

const concurrency = 12
for (let offset = 0; offset < singleEntries.length; offset += concurrency) {
  const batch = singleEntries.slice(offset, offset + concurrency)
  await Promise.all(
    batch.map(async (entry) => {
      const entryFile = path.join(esRoot, entry, 'index.js')
      const { code, moduleIds } = await bundleEntry(entryFile, uiRoot)

      for (const mod of moduleIds) {
        if (nonDefaultChunkPattern.test(mod)) {
          throw new Error(`Single-entry bundle "${entry}" pulled forbidden locale chunk: ${mod}`)
        }
      }
      for (const [lang, sentinel] of nonDefaultSentinels) {
        if (code.includes(sentinel)) {
          throw new Error(`Single-entry bundle "${entry}" leaked ${lang} locale string: "${sentinel}"`)
        }
      }
      if (lightweightEntries.includes(entry)) {
        for (const [domain, sentinel] of heavyZhSentinels) {
          if (code.includes(sentinel)) {
            throw new Error(`Lightweight bundle "${entry}" pulled unrelated heavy zh-CN dictionary (${domain}): "${sentinel}"`)
          }
        }
      }
      if (entry === 'locale-provider' && code.includes('暂无数据')) {
        throw new Error('locale-provider bundle must not contain component default zh-CN slices')
      }
    }),
  )
}

// Verify real consumer on-demand bundle with Empty + LocaleProvider + subpath locale/en-US
const consumerDir = await mkdtemp(path.join(tmpdir(), 'maple-react-locale-bundle-'))
try {
  const scopeDir = path.join(consumerDir, 'node_modules', '@maple-design')
  await mkdir(scopeDir, { recursive: true })
  await symlink(uiRoot, path.join(scopeDir, 'ui-react'), 'dir')
  const consumerEntry = path.join(consumerDir, 'entry.js')
  await writeFile(
    consumerEntry,
    [
      'import { createElement } from "react";',
      `import Empty from "${pkg.name}/empty";`,
      `import LocaleProvider from "${pkg.name}/locale-provider";`,
      `import enUS from "${pkg.name}/locale/en-US";`,
      'export function App() {',
      '  return createElement(LocaleProvider, { locale: "en-US", messages: { "en-US": enUS } }, createElement(Empty));',
      '}',
    ].join('\n'),
  )
  const { code, moduleIds } = await bundleEntry(consumerEntry, consumerDir)
  if (!code.includes('No Data') || !code.includes('Omitted breadcrumb items')) {
    throw new Error('Consumer subpath bundle did not include en-US dictionary')
  }
  for (const [lang, sentinel] of [
    ['fa-IR', 'انتخاب تاریخ'],
    ['ja-JP', '日付を選択'],
    ['zh-TW/zh-HK', '搜尋歷史'],
  ]) {
    if (code.includes(sentinel)) {
      throw new Error(`Consumer en-US bundle leaked ${lang} string: "${sentinel}"`)
    }
  }
  for (const [domain, sentinel] of heavyZhSentinels) {
    if (code.includes(sentinel)) {
      throw new Error(`Consumer Empty + en-US bundle leaked full zh-CN dictionary (${domain}): "${sentinel}"`)
    }
  }
  for (const mod of moduleIds) {
    if (/(?:^|\/)(?!locale-provider-)(?:locale\/(?:index\.js|(?:fa-ir|ja-jp|zh-tw|zh-hk|zh-cn)\/)|(?:locale|fa-IR|ja-JP|zh-TW|zh-HK|zh-CN)-[A-Za-z0-9_-]+\.js$)/.test(mod)) {
      throw new Error(`Consumer en-US bundle pulled forbidden locale module: ${mod}`)
    }
  }
} finally {
  await rm(consumerDir, { recursive: true, force: true })
}

console.log(
  `Component bundle gate passed: ${singleEntries.length} single entries + consumer en-US subpath bundle have zero locale leakage`,
)
