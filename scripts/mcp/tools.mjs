import { fromSeed } from "@sparknest/design-tokens-react/from-seed"
import { z } from 'zod'
import { demoReferences } from './catalog.mjs'
import { findPractices } from './practices.mjs'

const locale = z.enum(['zh-CN', 'en-US']).default('zh-CN')
const component = z
  .string()
  .min(1)
  .describe('Component, theme or style page id from search_components, e.g. select, button, themes, utilities or style')

function result(text, version, lang, route) {
  const content = [{ type: 'text', text }]
  if (version) {
    const scope = lang ? ` (${lang})` : ''
    content.push({
      type: 'text',
      text: `@maple-design/ui-react@${version}${scope}` + (route ? ` · Website: https://maple.show/react${route}` : ''),
    })
  }
  return { content }
}

async function getPage(pages, id, language) {
  const page = (await pages(language)).find((entry) => entry.id === id.toLowerCase())
  if (!page) {
    throw new Error('Unknown component for ' + language + ': ' + id + '. Use search_components.')
  }
  return page
}

export function registerTools(server, load, versionInput = {}) {
  const practiceData = async (version, lang) => {
    const catalog = await load(version)
    const data = await catalog.practices(lang)
    if (!data) {
      throw new Error('This release snapshot predates business practices.')
    }
    if (!data.pages.length) {
      throw new Error(
        'No authored business practices for ' + lang + ' in this version. Try another locale explicitly.',
      )
    }
    return data
  }

  server.registerTool(
    'search_practices',
    {
      description:
        'Start here for mobile business pages. Find official Maple React best practices by scenario (form, list, dashboard, approval, alarm, warehouse, strategy, schedule), workflow keyword or title. Empty query lists available scenarios.',
      inputSchema: { ...versionInput, locale, query: z.string().default('') },
    },
    async ({ version, locale: lang, query }) => {
      const { pages } = await practiceData(version, lang)
      const matches = findPractices(pages, query, lang)
      return result(
        matches.map((p) => p.id + ' — ' + p.title + '\n' + p.summary).join('\n\n') ||
          'No matching scenario. Try a shorter keyword or omit query.',
        version,
        lang,
      )
    },
  )

  server.registerTool(
    'get_practice',
    {
      description:
        'Read an official mobile business scenario, recommended workflow and standalone React TSX examples with complete imports. Routes identify sibling examples for cross-page navigation.',
      inputSchema: {
        ...versionInput,
        locale,
        practice: z.string().min(1).describe('Scenario id from search_practices'),
      },
    },
    async ({ version, locale: lang, practice }) => {
      const { pages, files } = await practiceData(version, lang)
      const page = pages.find((p) => p.id === practice)
      if (!page) {
        throw new Error('Unknown business scenario. Use search_practices.')
      }
      const response = result(page.markdown, version, lang, page.route)
      const routes = pages.map((p) => p.route + ' → ' + p.entries.join(', ')).join('\n')
      response.content.push({
        type: 'text',
        text:
          'Locale: ' +
          lang +
          '\nEntry: ' +
          page.entries.join(', ') +
          '\nUse the standalone imports shown in the example. For cross-page flows retrieve the linked scenarios in the same version.\n' +
          routes,
      })
      for (const path of page.files) {
        response.content.push({ type: 'text', text: path + '\n\n' + files[path] })
      }
      return response
    },
  )

  server.registerTool(
    'search_components',
    {
      description:
        'Find Maple React component, theme (`themes`) and style utility (`utilities`, `style`) ids by name, title or literal documentation keyword (including props, tokens, corner radius, shape and variant conventions). Omit query to list all.',
      inputSchema: { ...versionInput, query: z.string().default(''), locale },
    },
    async ({ query, locale: lang, version }) => {
      const catalog = await load(version)
      const term = query.trim().toLowerCase()
      const matches = (await catalog.pages(lang))
        .map((page) => {
          const name = (page.id + ' ' + page.title).toLowerCase()
          const rank = page.id === term ? 0 : name.includes(term) ? 1 : 2
          return { page, rank }
        })
        .filter(({ page, rank }) => rank < 2 || page.markdown.toLowerCase().includes(term))
        .sort((a, b) => a.rank - b.rank || a.page.id.localeCompare(b.page.id))
      return result(
        matches.map(({ page }) => page.id + ' — ' + page.title).join('\n') || 'No matching component.',
        version,
        lang,
      )
    },
  )

  server.registerTool(
    'get_component',
    {
      description:
        'Read the Maple React component, theme or style guide Markdown including API/token tables and standalone TSX example links. Use get_demo to read a referenced TSX source.',
      inputSchema: { ...versionInput, component, locale },
    },
    async ({ component: id, locale: lang, version }) => {
      const catalog = await load(version)
      const page = await getPage(catalog.pages, id, lang)
      return result(page.markdown, version, lang, page.route)
    },
  )

  server.registerTool(
    'get_demo',
    {
      description:
        'Read the complete standalone React TSX source (including imports) of a demo referenced by get_component in the selected language.',
      inputSchema: {
        ...versionInput,
        component,
        locale,
        source: z
          .string()
          .min(1)
          .describe('Exact example path listed by get_component, e.g. ../examples/select/example/demos/MultipleSelection.zh-CN.tsx'),
      },
    },
    async ({ component: id, locale: lang, source, version }) => {
      const catalog = await load(version)
      const page = await getPage(catalog.pages, id, lang)
      if (!source.endsWith('.tsx') || !demoReferences(page.markdown).includes(source)) {
        throw new Error('Demo is not referenced by this component page: ' + source)
      }
      return result(await catalog.readDemo(page, source), version, lang, page.route)
    },
  )

  server.registerTool(
    'generate_theme_from_seed',
    {
      description:
        'Generate a contrast-safe W3C DTCG / OKLCH StyleVars theme object from high-level brand & visual seeds (primary, accent, surface, content, info, success, warning, danger, mode, radius, borderWidth, shadow, backdropBlur, density, fontFamily, recipe).',
      inputSchema: {
        primary: z.string().optional().describe('Primary action CSS color (#hex, rgb(), hsl(), or oklch())'),
        accent: z.string().optional().describe('Selection/focus accent CSS color'),
        surface: z.string().optional().describe('Page background CSS color'),
        content: z.string().optional().describe('Primary ink CSS color'),
        info: z.string().optional().describe('Informational status CSS color'),
        success: z.string().optional().describe('Success status CSS color'),
        warning: z.string().optional().describe('Warning status CSS color'),
        danger: z.string().optional().describe('Danger/error status CSS color'),
        mode: z.enum(['light', 'dark']).optional(),
        radius: z
          .union([
            z.enum(['none', 'sharp', 'sm', 'md', 'lg', 'xl', 'pill']),
            z.object({ sm: z.string().optional(), md: z.string().optional(), lg: z.string().optional(), pill: z.string().optional() }),
          ])
          .optional(),
        borderWidth: z.string().optional(),
        shadow: z
          .union([
            z.enum(['none', 'flat', 'crisp', 'soft', 'brutal']),
            z.object({ sm: z.string().optional(), md: z.string().optional(), lg: z.string().optional() }),
          ])
          .optional(),
        backdropBlur: z.string().optional().describe("Blur preset ('none' | 'sm' | 'md' | 'lg') or CSS length/blur()"),
        density: z
          .union([
            z.enum(['compact', 'default', 'comfortable']),
            z.object({
              xs: z.string().optional(),
              sm: z.string().optional(),
              md: z.string().optional(),
              lg: z.string().optional(),
              xl: z.string().optional(),
            }),
          ])
          .optional(),
        fontFamily: z.string().optional(),
        recipe: z
          .object({
            tonalMix: z.string().optional(),
            standardBgMix: z.string().optional(),
            standardBorderMix: z.string().optional(),
            hoverOpacity: z.union([z.number(), z.string()]).optional(),
            activeOpacity: z.union([z.number(), z.string()]).optional(),
            plainHoverOpacity: z.union([z.number(), z.string()]).optional(),
            plainActiveOpacity: z.union([z.number(), z.string()]).optional(),
          })
          .optional(),
        prefix: z.enum(['c', 'mp']).optional().describe('Token prefix: c for Cedar desktop, mp for Maple mobile'),
      },
    },
    (input) => {
      const inferredPrefix = input.prefix ?? 'mp'
      const seed = { ...input }
      delete seed.prefix
      const styleVars = fromSeed(seed, { prefix: inferredPrefix })
      return { content: [{ type: 'text', text: JSON.stringify(styleVars, null, 2) }] }
    },
  )
}
