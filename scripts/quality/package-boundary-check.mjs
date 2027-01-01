import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  isCallExpression,
  isExportDeclaration,
  isExternalModuleReference,
  isIdentifier,
  isImportDeclaration,
  isImportTypeNode,
  isLiteralTypeNode,
  isStringLiteral,
  SyntaxKind,
} from 'typescript/ast'
import { API } from 'typescript/sync'

const api = new API()

const framework = 'react'
const internalScope = /^@(cedar-design|maple-design|sparknest)\//
const frameworkNeutralInternalPackages = new Set(['@sparknest/map-core'])
const opposite = framework === 'vue'
  ? /^(react(?:-dom)?(?:\/|$)|@types\/react(?:-dom)?(?:\/|$)|@vitejs\/plugin-react(?:-|$))/
  : /^(vue(?:-router|press)?(?:\/|$)|@vue(?:use)?\/|@types\/vue(?:\/|$)|@vitejs\/plugin-vue(?:-|$)|@vuepress\/|unplugin-vue-components(?:\/|$))/
const skipped = new Set(['node_modules', '.git', '.maple', '.cache', '.cache-build', '.temp', '.temp-build', '.vite', '.pnpm-store', 'dist', 'es', 'lib', 'umd', 'types', 'types-generated', 'coverage', 'artifacts', 'highlight'])
const dependencyFields = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']
const packageName = name => internalScope.test(name) ? name.split('/').slice(0, 2).join('/') : name
const readJson = path => JSON.parse(readFileSync(path, 'utf8'))

export function validatePackageName(name, where) {
  if (typeof name !== 'string' || !name.endsWith(`-${framework}`)) throw new Error(`${where}: package name must identify ${framework}: ${name}`)
}
export function validateDependency(name, where) {
  if (opposite.test(name)) throw new Error(`${where}: cross-framework dependency ${name}`)
  const pkgName = packageName(name)
  if (internalScope.test(name) && !frameworkNeutralInternalPackages.has(pkgName) && !pkgName.endsWith(`-${framework}`)) throw new Error(`${where}: internal dependency must end in -${framework}: ${name}`)
  if (/^@(?:cedarjs|maplejs|cedar|maple)\//.test(name) || name === '@bfehub/vuepress-plugin-code-block') throw new Error(`${where}: obsolete package reference ${name}`)
}
function validateFrameworkReference(value, where) {
  const other = framework === 'react'
    ? /(?:^|\/)(?:design-ui|cedar-design-web|maple-design-mobile)(?:\/|$)/
    : /(?:^|\/)(?:design-ui-react|cedar-design-web-react|maple-design-mobile-react)(?:\/|$)/
  if (other.test(value)) throw new Error(`${where}: cross-framework repository reference ${value}`)
}
export function validateLocaleBoundary(specifier, file, root) {
  const rel = relative(root, file).replaceAll('\\', '/')
  if (!rel.startsWith('packages/ui/src/')) return
  if (rel === 'packages/ui/src/index.ts' || rel.startsWith('packages/ui/src/locale/')) return
  const segments = rel.split('/')
  if (segments.includes('__tests__') || segments.includes('example') || segments.includes('docs')) return
  if (specifier.startsWith('.')) {
    const target = relative(resolve(root, 'packages/ui/src'), resolve(dirname(file), specifier)).replaceAll('\\', '/')
    if (target === 'locale' || /^locale\/index(?:\.[cm]?[jt]sx?)?$/.test(target)) {
      throw new Error(`${rel}: component source must not import the locale barrel (${specifier}); use locale/runtime or locale/defaults/*`)
    }
    if (/^locale\/(?:en-US|fa-IR|ja-JP|zh-TW|zh-HK|en-us|fa-ir|ja-jp|zh-tw|zh-hk)(?:\/|\.[cm]?[jt]sx?|$)/.test(target)) {
      throw new Error(`${rel}: component source must not import non-default locale pack (${specifier})`)
    }
    if (/^locale\/(?:zh-CN|zh-cn)(?:\/|\.[cm]?[jt]sx?|$)/.test(target)) {
      throw new Error(`${rel}: component source must not import full zh-CN locale pack (${specifier}); use locale/defaults/*`)
    }
    return
  }
  if (/^@(?:maple-design|cedar-design)\/ui-(?:react|vue)\/locale(?:\/(?:index|en-US|fa-IR|ja-JP|zh-TW|zh-HK|zh-CN|en-us|fa-ir|ja-jp|zh-tw|zh-hk|zh-cn))?$/.test(specifier)) {
    throw new Error(`${rel}: component source must not import locale barrel or pack (${specifier})`)
  }
}
function excluded(root, folder) {
  const path = relative(root, folder).replaceAll('\\', '/')
  return /^(?:release|audits\/evidence)(?:\/|$)/.test(path) || /^packages\/ui\/site(?:\/|$)/.test(path)
}
function filesIn(root, visit) {
  function walk(folder) {
    if (excluded(root, folder)) return
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const file = resolve(folder, entry.name)
      if (entry.isDirectory()) { if (!skipped.has(entry.name)) walk(file) }
      else if (entry.isFile()) visit(file)
    }
  }
  walk(root)
}
function validateLocalReference(name, specifier, file) {
  if (!/^(link|file):/.test(specifier)) return
  const target = resolve(dirname(file), specifier.replace(/^(link|file):/, ''), 'package.json')
  if (!existsSync(target)) throw new Error(`Missing linked package: ${target}`)
  const targetName = readJson(target).name
  if (targetName !== name) throw new Error(`Linked package name mismatch: ${name} -> ${targetName}`)
  validateDependency(targetName, file)
}
function diagnosticMessage(diagnostic) {
  return [diagnostic.text, ...(diagnostic.messageChain ?? []).map(diagnosticMessage)].join(' ')
}

export function sourceImports(file, text) {
  if (file.endsWith('.vue')) throw new Error(`${file}: cross-framework Vue source file`)
  const filename = /\.[jt]sx$/.test(file) ? `${file}.tsx` : `${file}.ts`
  const imports = []
  const snapshot = api.createSnapshot({
    fileSystem: { kind: 'full', files: { [filename]: text } },
    createPrograms: [{ rootFiles: [filename], compilerOptions: { noLib: true, noResolve: true, types: [] } }],
  })
  try {
    const [program] = snapshot.operation.createdPrograms
    const [error] = program.getSyntacticDiagnostics()
    if (error) throw new Error(`${file}: source syntax error: ${diagnosticMessage(error)}`)
    const ast = program.getSourceFile(filename)
    function visit(node) {
      if (
        (isImportDeclaration(node) || isExportDeclaration(node)) &&
        node.moduleSpecifier &&
        isStringLiteral(node.moduleSpecifier)
      )
        imports.push(node.moduleSpecifier.text)
      if (isImportTypeNode(node) && isLiteralTypeNode(node.argument) && isStringLiteral(node.argument.literal))
        imports.push(node.argument.literal.text)
      if (
        isCallExpression(node) &&
        (node.expression.kind === SyntaxKind.ImportKeyword ||
          (isIdentifier(node.expression) && node.expression.text === 'require')) &&
        node.arguments[0] &&
        isStringLiteral(node.arguments[0])
      )
        imports.push(node.arguments[0].text)
      if (isExternalModuleReference(node) && isStringLiteral(node.expression)) imports.push(node.expression.text)
      node.forEachChild(visit)
    }
    visit(ast)
  } finally {
    snapshot.dispose()
  }
  return imports
}
export function auditPackages(root) {
  root = resolve(root)
  const rootManifest = readJson(resolve(root, 'package.json'))
  const templates = rootManifest.name === '@maple-design/workspace-vue' ? {
    'packages/cli/template/generators/base/package.json': 'maple-library-template-vue',
  } : {}
  const manifests = []
  filesIn(root, file => {
    if (file.endsWith('/package.json')) manifests.push({ file, label: relative(root, file).replaceAll('\\', '/'), pkg: readJson(file) })
  })
  const names = new Set()
  const workspaceNames = new Set(manifests.filter(({ label }) => label === 'package.json' || /^packages\/[^/]+\/package\.json$/.test(label)).map(({ pkg }) => pkg.name))
  for (const { file, label, pkg } of manifests) {
    const workspace = label === 'package.json' || /^packages\/[^/]+\/package\.json$/.test(label)
    const expectedMcpName = rootManifest.name === '@maple-design/workspace-react'
      ? '@maple-design/local-mcp-react'
      : '@cedar-design/local-mcp-react'
    const privateMcpService =
      label === 'scripts/mcp/package.json' && pkg.name === expectedMcpName && pkg.private === true
    if (!workspace && !privateMcpService && !(label in templates)) throw new Error(`Unclassified package.json: ${label}; internal source modules must not contain package manifests`)
    if (/^packages\/(?:cedar|maple)-/.test(label)) throw new Error(`Branded package directory: ${label}`)
    validatePackageName(pkg.name, label)
    if (names.has(pkg.name)) throw new Error(`Duplicate package name: ${pkg.name}`)
    names.add(pkg.name)
    if (label in templates && pkg.name !== templates[label]) throw new Error(`Template name mismatch: ${label}: expected ${templates[label]}`)
    for (const field of dependencyFields) {
      for (const [name, specifier] of Object.entries(pkg[field] ?? {})) {
        if (label in templates && specifier.startsWith('catalog:')) throw new Error(`${label}: project template leaks a local dependency ${name}: ${specifier}`)
        const alias = /^npm:(@[^/]+\/[^@/]+|[^@/]+)(?:@|$)/.exec(specifier)?.[1]
        if (name === pkg.name || alias === pkg.name) throw new Error(`${label}: package depends on itself via ${field}: ${name}`)
        validateDependency(name, `${label}#${field}`)
        if (alias) validateDependency(alias, `${label}#${field} alias`)
        if (specifier.startsWith('workspace:') && !workspaceNames.has(name)) throw new Error(`${label}: missing workspace package ${name}`)
        if (internalScope.test(name)) validateLocalReference(name, specifier, file)
      }
    }
    for (const [name, specifier] of Object.entries(pkg.pnpm?.overrides ?? {})) {
      if (internalScope.test(name)) { validateDependency(name, `${label}#pnpm.overrides`); validateLocalReference(name, specifier, file) }
    }
    for (const [name, target] of Object.entries(typeof pkg.bin === 'string' ? { [pkg.name]: pkg.bin } : pkg.bin ?? {})) {
      if (!existsSync(resolve(dirname(file), target))) throw new Error(`${label}: missing executable ${name}: ${target}`)
    }
    for (const field of ['repository', 'bugs']) {
      if (/https?:\/\/xxx(?:\/|$)/.test(JSON.stringify(pkg[field] ?? ''))) throw new Error(`${label}: placeholder ${field} URL`)
    }
    for (const [name, command] of Object.entries(pkg.scripts ?? {})) {
      validateFrameworkReference(command, `${label}#scripts.${name}`)
      for (const match of command.matchAll(/@(?:cedar-design|maple-design|sparknest)\/[\w.-]+/g)) validateDependency(match[0], `${label}#scripts.${name}`)
    }
  }
  for (const label of Object.keys(templates)) if (!manifests.some(item => item.label === label)) throw new Error(`Missing project template: ${label}`)
  if ('packages/cli/template/generators/base/package.json' in templates) {
    for (const file of ['ui-build.config.mjs', 'tsconfig.declaration.json']) {
      const path = `packages/cli/template/generators/base/${file}`
      if (!existsSync(resolve(root, path))) throw new Error(`Missing template compiler config: ${path}`)
    }
  }
  let sourceCount = 0
  filesIn(root, file => {
    const label = relative(root, file)
    if (!/\.(?:[cm]?[jt]sx?|vue)$/.test(file) || /\.(?:test|spec)\./.test(file) || label.split(/[\\/]/).includes('__tests__')) return
    sourceCount++
    for (const specifier of sourceImports(file, readFileSync(file, 'utf8'))) {
      validateDependency(specifier, label)
      validateFrameworkReference(specifier, label)
      validateLocaleBoundary(specifier, file, root)
    }
  })
  const result = { packages: workspaceNames.size, templates: Object.keys(templates).length, sourceCount }
  console.log(`${framework}: ${result.packages} workspace manifests, ${result.templates} templates and ${sourceCount} authored modules passed package boundaries`)
  return result
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) auditPackages(process.argv[2] ?? process.cwd())
