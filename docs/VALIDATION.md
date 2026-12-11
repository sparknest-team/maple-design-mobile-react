# Validation record

Current source coverage is recorded in [SOURCE-COVERAGE.md](SOURCE-COVERAGE.md), with component behavior and remaining acceptance in [REWRITE-PROGRESS.md](REWRITE-PROGRESS.md).

The initial Button and Input batches below are historical records. Their test counts and batch exclusions describe those earlier checks. The December 7 consolidated quality results are recorded in SOURCE-COVERAGE.

## Initial component validation (historical)

Date: 2026-10-30 (Asia/Shanghai). Scope: Button / ButtonGroup alpha.

- `pnpm check:styles`: all 24 copied style assets match the recorded Vue working-tree hashes.
- `pnpm quality`: type checking, 18 behavior tests, ESM/CJS and declaration builds, production documentation build, and package consumption checks passed.
- Package checks create a real tgz with `pnpm pack`, extract it into a temporary consumer, resolve package exports, and verify that production CSS survives tree shaking.
- The built package renders with ReactDOMServer in a Node process without a DOM.
- Behavior tests cover native props/ref, keyboard submit, disabled/loading interception, anchor semantics, group inheritance and overrides, all five loading animations, StrictMode timer cleanup, and synchronous reentry.
- Browser checks covered mobile-width layout and click counts. Document width did not exceed the viewport; the default button height measured 48px.

Firefox/WebKit, native devices, and exhaustive Vue/React visual parity remain open. The package has not been published to npm; the documentation site has not been deployed.

## Input family validation

- Input, InputPassword, InputGroup and InputGroupLabel added in direct-edit mode.
- 24 Input behavior tests plus 18 existing Button tests pass (42 per library).
- Input tests include controlled rejection, accepted/rejected clear, empty-value factories, IME deduplication, external updates during composition, caret restoration, Unicode limits, trim commits, native form resets, inherited disabled/readonly state and password visibility.
- Browser checks verified controlled updates, clearing with retained focus, password visibility, Unicode truncation, group override behavior and default heights (Cedar 32px; Maple 48px). Maple at a phone viewport had no horizontal page overflow.
- Form context, async validation and popup editing remain outside this batch. The cross-browser/device matrix remains pending.

## Webpack 4 package consumption

The December 4 check used the UI tarball, React 19.2.0, Webpack 4.46.0, style-loader 1.3.0 and css-loader 3.6.0. The production bundle imported Button and Input from the root and their component subpaths, checked export identity, and loaded button, full-library and reset styles. Chromium rendered the button with inline-flex layout and ran its click handler. The Webpack parser (Acorn 6.4.2) also parsed 662 published JavaScript files using the ES2019 grammar.

Webpack 4 resolves physical paths. Use the following resolution and loader settings in the consumer's CommonJS webpack configuration. The UI package ships ES2019 syntax. The Babel rule covers the application and its other JavaScript dependencies.

```js
const path = require("path");
const ui = "@maple-design/ui-react";
const root = path.dirname(require.resolve(ui + "/package.json"));

module.exports = {
  mode: "production",
  resolve: {
    alias: {
      [ui + "/reset.css$"]: path.join(root, "reset/index.css"),
      [ui]: path.join(root, "es"),
    },
  },
  module: {
    rules: [
      { test: /\.css$/, use: ["style-loader", "css-loader"] },
      {
        test: /\.[cm]?js$/,
        exclude: file => file.startsWith(root + path.sep),
        type: "javascript/auto",
        use: {
          loader: "babel-loader",
          options: {
            babelrc: false,
            configFile: false,
            presets: [["@babel/preset-env", { targets: { chrome: "70" }, modules: false }]],
          },
        },
      },
    ],
  },
};
```


## React 18.3.1 and 19.2.0 package consumption

On December 4, each runtime and its matching React DOM and TypeScript declarations passed the packed consumer checks, including ESM and CommonJS imports, server rendering, bilingual example type checking and a production Vite build. CI runs the default React 19 check and repeats the package check with React 18.3.1, @types/react 18.3.32 and @types/react-dom 18.3.7. To run against an installed peer set locally, set REACT_CONSUMER_MODULES to the absolute path of its node_modules directory before running pnpm package:check.

Examples that import `Activity` are checked with React 19.2, which provides that API. The React 18.3.1 run still compiles the bilingual examples that use its public API and tests the installed components.

A separate React 18.3.1 DOM consumer hydrated a Card containing Button and Input. Its closed panel retained the inert attribute, hydration reused the server-rendered input, the button focused it, typing updated the controlled value, and unmount cleared its ref. React 18 development SSR emitted useLayoutEffect warnings. The hydration check reported zero recoverable errors.

## December 8 packed consumer and documentation checks

The full test suite passed 2,732 tests in 288 files with Node 26.13.1. Workspace package boundaries, style baselines, Oxlint, and TypeScript checks passed.

React 18.3.1 and 19.2.0 each passed the independent consumer type check and production build. Each run resolved 920 export targets from the installed tarball and checked ESM, CommonJS and CSS. The React 18 run compiled 1,828 localized preview examples and the React 19 run compiled 1,858. Each compiled 103 additional Markdown examples.

The production reference matched the corresponding authored files after the documentation source transformation. The comparison covered 101 component reference pages and 916 downloadable TSX examples per language.

## December 8 source copy feedback

The shared React preview ignores clipboard completions from superseded requests or an earlier language or source. A current clipboard failure opens and selects the complete source for manual copying. The Cedar documentation regression covers both races in the DOM and compares each clipboard payload with the corresponding language source. This site rebuilt successfully and passed 47 documentation tests.

## December 8 mobile preview and final documentation rebuild

The shared preview subscribes to viewport changes and skips embedded documents. The DOM regression verifies the stored outline preference, lazy iframe loading, and keeping the iframe mounted when switching back to the outline. Design UI React passed its full workspace check and both documentation sites rebuilt successfully.

## December 8 example link server rendering and hydration

The shared preview renders edit and preview links on the server. After hydration, the links use the current route, query parameters, and reading direction. Opening an editor link directly hydrates the page before switching to the requested example. The Cedar DOM suite passed 48 tests, including both hydration cases with zero recoverable errors. The packed preview rendered ESM and CommonJS links without browser globals under React 18.3.1 and 19.2.0. Both documentation sites rebuilt successfully.

## December 8 Next.js App Router package check

A separate Next.js 16.5.1 App Router project installed the Maple React UI and icon tarballs alongside React 19.2.0. The production Turbopack build and TypeScript check passed. A Server Component rendered Button and Input from the package root and public subpaths, with the individual component CSS present in the static output. The pre-rendered button kept its native submit type and the input kept its initial value.

In Chromium, typing into an Input in a Client Component updated the controlled value on the page. Clicking Button cleared that field and its displayed value. The server-rendered companion input retained its initial value throughout the interaction.

## December 8 CSS presets and documentation MCP

Separate consumer projects installed the packed React presets and generated CSS with UnoCSS 0.58.9 and 66.13.0 and Tailwind CSS 3.4.19 and 4.3.5. Both package formats produced the branded colors, font size, spacing, and breakpoint. UnoCSS branded generators can run in the same process without carrying a prefix from an earlier generator. The workspace quality check includes this regression.

The preset, playground, and VS Code extension builds passed. A separate MCP stdio client read the Chinese and English Input references, and the returned example source matched the corresponding downloadable TSX from the built site.

## December 8 consolidated workspace and package recheck

The full suite passed 2,788 tests in 289 files. Workspace boundaries, local style baselines, the UnoCSS preset, Oxlint, TypeScript, and the library and documentation builds passed.

React 18.3.1 and 19.2.0 each resolved 920 packed export targets. The independent consumers verified ESM, CommonJS, declarations and CSS. React 18 built 1,828 localized preview examples and React 19 built 1,858. Each built 103 additional Markdown examples.

Comparing the generated reference with the production files matched all 2,051 assets, including 101 component pages and 916 downloadable standalone examples per language.

## December 9 workspace and package recheck

`pnpm quality` passed, including 2,826 tests in 289 files. The packed Cascader CSS check now covers the direct search field and the popup search editor under their current selectors.

React 18.3.1 and 19.2.0 consumers each verified 920 packed export targets, including ESM, CommonJS, declarations, and styles. React 18 compiled 1,842 localized preview examples and React 19 compiled 1,872. Both compiled 103 additional Markdown examples.

All 2,063 generated reference assets matched the production files byte for byte, including 101 component pages and 922 downloadable TSX files per language.

## December 9 recheck after the Tabs fieldset fix

`pnpm quality` passed, including 2,837 tests in 290 files. The React 19.2.0 consumer verified 920 export targets and compiled 1,950 localized preview examples and 107 additional Markdown examples.

All 2,157 generated reference assets matched the production files byte for byte, including 101 component pages and 969 downloadable TSX files per language.

The packed Tabs checks passed on React 18.3.1 and 19.2.0 in ESM and CommonJS. They verified the six prop definitions at the root and Tabs subpath, activation and editing inside a disabled native fieldset, and swipe recovery after enabling it.

The React 18.3.1 consumer also verified 920 export targets and compiled 1,936 localized preview examples and 107 additional Markdown examples.
