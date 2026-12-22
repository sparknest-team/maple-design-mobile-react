import { existsSync } from 'node:fs'
import { glob, readdir, readFile, realpath } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { readPractices } from './practices.mjs'

const labels = {
  'zh-CN': { package: '包', version: '版本', page: '组件页面', examples: '示例' },
  'en-US': { package: 'Package', version: 'Version', page: 'Component page', examples: 'Examples' },
}

export function demoReferences(markdown) {
  const references = []
  for (const [, source] of markdown.matchAll(/\]\((\.\.\/examples\/[A-Za-z0-9._/-]+\.tsx)\)/g)) {
    if (!references.includes(source)) {
      references.push(source)
    }
  }
  return references
}

async function optionalText(file) {
  try {
    return (await readFile(file, 'utf8')).trim()
  } catch (error) {
    if (error.code === 'ENOENT') {
      return ''
    }
    throw error
  }
}

async function optionalJson(file) {
  const raw = await optionalText(file)
  return raw ? JSON.parse(raw) : undefined
}

function pascalCase(id) {
  return id
    .split('-')
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('')
}

function publicExportName(from, name) {
  if (!name.startsWith('_') || !name.endsWith('Component')) {
    return name
  }
  if (from.endsWith('/message')) {
    return 'MessageComponent'
  }
  return name.slice(1, -9)
}

async function createDemoTransformer(uiRoot) {
  const rootManifest = fileURLToPath(new URL('../../package.json', import.meta.url))
  const uiManifest = fileURLToPath(new URL('../../packages/ui/package.json', import.meta.url))
  const rootRequire = createRequire(rootManifest)
  const uiRequire = createRequire(uiManifest)
  const localResolver = resolve(uiRoot, '../resolver/index.cjs')
  const fallbackResolver = fileURLToPath(new URL('../../packages/resolver/index.cjs', import.meta.url))
  const resolverPath = existsSync(localResolver) ? localResolver : fallbackResolver
  const previewVite = resolve(dirname(uiRequire.resolve('@sparknest/ui-doc-preview-react')), '../vite.mjs')
  const [{ default: AutoImport }, { createStandaloneDemoSource }, resolverMod] = await Promise.all([
    import(pathToFileURL(rootRequire.resolve('unplugin-auto-import/vite')).href),
    import(pathToFileURL(previewVite).href),
    import(pathToFileURL(resolverPath).href),
  ])
  const MapleResolver = resolverMod.MapleResolver ?? resolverMod.default?.MapleResolver
  const resolveSymbol = MapleResolver()
  return createStandaloneDemoSource(() =>
    AutoImport({
      resolvers: [
        (identifier) => {
          const resolved = resolveSymbol(identifier)
          if (!resolved) {
            return resolved
          }
          return { ...resolved, name: publicExportName(resolved.from, resolved.name) }
        },
      ],
      injectAtEnd: false,
      dts: false,
    }),
  )
}

function pageRouteFor(id, language) {
  if (id === 'themes') {
    return `/${language}/themes/`
  }
  if (id === 'style') {
    return `/${language}/guide/style/`
  }
  if (id === 'utilities') {
    return `/${language}/guide/style/utilities/`
  }
  return `/${language}/components/${id}/`
}

export function liveCatalog(source) {
  const uiRoot = resolve(source, '..')
  const docsRoot = resolve(uiRoot, 'docs')
  let transformerPromise

  function transformDemo(code, filename) {
    transformerPromise ??= createDemoTransformer(uiRoot)
    return transformerPromise.then((transform) => transform(code, filename))
  }

  async function resolveInsideSource(path) {
    const target = await realpath(path)
    const rel = relative(source, target)
    if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) {
      throw new Error('Outside Maple React source tree: ' + path)
    }
    return { target, rel: rel.split(sep).join('/') }
  }

  async function pages(language) {
    const pkg = (await optionalJson(join(uiRoot, 'package.json'))) ?? {
      name: '@maple-design/ui-react',
      version: '0.0.0',
    }
    const navigation = await optionalJson(join(docsRoot, 'component-navigation.json'))
    const navMap = new Map((navigation?.components ?? []).map((item) => [item.id, item.name]))
    const words = labels[language]
    const entries = await readdir(source, { withFileTypes: true })
    const docs = []

    for (const entry of entries) {
      if (!entry.isDirectory() || entry.name === 'map' || entry.name.startsWith('_')) {
        continue
      }
      const id = entry.name
      const componentRoot = join(source, id)
      const docsDir = join(componentRoot, 'docs')
      const api =
        (await optionalText(join(docsDir, `api.${language}.md`))) ||
        (await optionalText(join(docsDir, `${language}.md`)))
      const guideFile = join(docsDir, `examples.${language}.md`)
      const guide = await optionalText(guideFile)
      if (!api && !guide) {
        continue
      }

      const demoFiles = new Map()
      const registerExample = async (candidatePath) => {
        const { target, rel } = await resolveInsideSource(candidatePath)
        if (!rel.endsWith('.tsx')) {
          throw new Error(`Invalid ${language} example reference for ${id}: ${candidatePath}`)
        }
        const ref = `../examples/${rel}`
        demoFiles.set(ref, target)
        return `[${rel.split('/').at(-1)}](${ref})`
      }

      const rewriteLinks = async (text, baseDir) => {
        let output = text
        const tagMatches = [...output.matchAll(/^<demo\s+src="([^"]+)"><\/demo>[ \t]*$/gm)]
        for (const [full, relFile] of tagMatches) {
          const link = await registerExample(resolve(baseDir, relFile))
          output = output.replace(full, link)
        }
        const mdMatches = [...output.matchAll(/\[([^\]]+)\]\((\.\.?\/[^)\s]+\.tsx)\)/g)]
        for (const [full, , relFile] of mdMatches) {
          if (relFile.startsWith('../examples/')) {
            continue
          }
          const resolved = resolve(baseDir, relFile)
          if (existsSync(resolved)) {
            const link = await registerExample(resolved)
            output = output.replace(full, link)
          }
        }
        return output
      }

      const rewrittenApi = api ? await rewriteLinks(api, docsDir) : ''
      let examplesSection = ''
      if (guide) {
        examplesSection = await rewriteLinks(guide, docsDir)
      } else if (demoFiles.size === 0) {
        const discovered = []
        for await (const relFile of glob(`example/**/*.${language}.tsx`, { cwd: componentRoot })) {
          discovered.push(join(componentRoot, relFile))
        }
        if (discovered.length === 0 && language !== 'zh-CN') {
          for await (const relFile of glob('example/**/*.zh-CN.tsx', { cwd: componentRoot })) {
            const candidate = join(componentRoot, relFile.replace(/\.zh-CN\.tsx$/, `.${language}.tsx`))
            if (existsSync(candidate)) {
              discovered.push(candidate)
            }
          }
        }
        discovered.sort()
        if (discovered.length > 0) {
          const links = []
          for (const file of discovered) {
            links.push('- ' + (await registerExample(file)))
          }
          examplesSection = `## ${words.examples}\n\n${links.join('\n')}`
        }
      }

      const navTitle = navMap.get(id)
      const headingFromDoc = (rewrittenApi || examplesSection).match(/^#\s+(.+)$/m)?.[1]?.trim()
      const title = (language === 'zh-CN' && navTitle) || headingFromDoc || pascalCase(id)
      const route = pageRouteFor(id, language)
      const cleanApi = rewrittenApi.replace(/^#\s+.+\r?\n+/, '').trim()
      const header = [
        `# ${title}`,
        '',
        `${words.package}: \`${pkg.name}\``,
        `${words.version}: \`${pkg.version}\``,
        `${words.page}: [${title}](https://maple.show/react${route})`,
      ].join('\n')
      const markdown = [header, cleanApi, examplesSection].filter(Boolean).join('\n\n') + '\n'

      docs.push({ id, title, route, markdown, demoFiles })
    }

    return docs.sort((a, b) => a.id.localeCompare(b.id, 'en'))
  }

  async function readDemo(page, sourcePath) {
    const target = page.demoFiles?.get(sourcePath)
    if (!target) {
      throw new Error('Demo is not referenced by this component page: ' + sourcePath)
    }
    const { target: verified } = await resolveInsideSource(target)
    const raw = await readFile(verified, 'utf8')
    return transformDemo(raw, verified)
  }

  return {
    pages,
    practices: (locale) => readPractices(docsRoot, locale, transformDemo),
    readDemo,
  }
}
