import { existsSync } from 'node:fs'
import { glob, readdir, readFile, realpath } from 'node:fs/promises'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'

export async function readPractices(docsRoot, locale, transformDemo) {
  const practicesRoot = join(docsRoot, 'practices')
  if (!existsSync(practicesRoot)) {
    return { pages: [], files: Object.create(null) }
  }
  const pages = []
  const files = Object.create(null)

  for await (const guideRel of glob(`*/guide.${locale}.md`, { cwd: practicesRoot })) {
    const [id] = guideRel.split(/[\\/]/)
    const scenarioDir = join(practicesRoot, id)
    const rawGuide = (await readFile(join(scenarioDir, `guide.${locale}.md`), 'utf8')).trim()
    const demoNames = (await readdir(scenarioDir))
      .filter((name) => name.endsWith(`.${locale}.tsx`))
      .sort()
    if (!demoNames.length) {
      continue
    }

    const route = `/${locale}/practices/${id}/`
    const title = rawGuide.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? id
    const summary =
      rawGuide
        .split(/\r?\n\s*\r?\n/)
        .map((paragraph) => paragraph.trim())
        .find((paragraph) => paragraph && !/^[#<[]/.test(paragraph)) ?? ''

    const entries = []
    const needed = new Set()
    const realPracticesRoot = await realpath(practicesRoot)

    async function collect(file, isEntry = false) {
      const actual = await realpath(file)
      const rel = relative(realPracticesRoot, actual)
      if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) {
        throw new Error('Outside Maple React practices directory: ' + file)
      }
      const normalized = rel.split(sep).join('/')
      if (!/\.(?:tsx?|[cm]?js|css|less)$/.test(normalized)) {
        throw new Error('Unsupported practice source in ' + route + ': ' + normalized)
      }
      const key = isEntry ? `examples/practices/${normalized.split('/').at(-1)}` : `examples/practices/${normalized}`
      if (needed.has(key)) {
        return key
      }
      needed.add(key)
      const rawCode = await readFile(actual, 'utf8')
      const transformed = normalized.endsWith('.tsx') && transformDemo ? await transformDemo(rawCode, actual) : rawCode
      files[key] ??= transformed
      for (const [, specifier] of rawCode.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)["'](\.{1,2}\/[^"']+)["']/g)) {
        const candidate = resolve(dirname(actual), specifier)
        for (const ext of ['', '.tsx', '.ts', '.mjs', '.js', '.css', '.less']) {
          if (existsSync(candidate + ext)) {
            await collect(candidate + ext, false)
            break
          }
        }
      }
      return key
    }

    const demoLinks = []
    for (const demoName of demoNames) {
      const key = await collect(join(scenarioDir, demoName), true)
      entries.push(key)
      demoLinks.push(`[${demoName}](../${key})`)
    }

    const pageLabel = locale === 'zh-CN' ? '场景页面' : 'Scenario page'
    const markdown = [
      rawGuide,
      `[${pageLabel}](https://maple.show/react${route})`,
      ...demoLinks,
    ].join('\n\n') + '\n'

    pages.push({ id, route, title, summary, markdown, entries, files: [...needed] })
  }

  return { pages: pages.sort((a, b) => a.id.localeCompare(b.id, 'en')), files }
}

export function findPractices(pages, query, locale) {
  const term = query.toLowerCase().trim()
  if (!term) {
    return pages
  }
  const words = Array.from(new Intl.Segmenter(locale, { granularity: 'word' }).segment(term))
    .filter((word) => word.isWordLike && word.segment.length > 1)
    .map((word) => word.segment)
  return pages
    .map((page) => {
      const heading = [page.id, page.title, page.summary].join(' ').toLowerCase()
      const body = page.markdown.toLowerCase()
      let score = heading.includes(term) ? 10 : 0
      for (const word of new Set([term, ...words])) {
        if (heading.includes(word)) {
          score += 4
        } else if (body.includes(word)) {
          score += 2
        }
      }
      return { page, score }
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.page)
}
