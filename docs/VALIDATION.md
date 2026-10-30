# Initial component validation

Date: 2026-10-30 (Asia/Shanghai). Scope: Button / ButtonGroup alpha.

- `pnpm check:styles`: all 24 copied style assets match the recorded Vue working-tree hashes.
- `pnpm quality`: type checking, 18 behavior tests, ESM/CJS and declaration builds, production documentation build, and package consumption checks passed.
- Package checks create a real tgz with `pnpm pack`, extract it into a temporary consumer, resolve package exports, and verify that production CSS survives tree shaking.
- The built package renders with ReactDOMServer in a Node process without a DOM.
- Behavior tests cover native props/ref, keyboard submit, disabled/loading interception, anchor semantics, group inheritance and overrides, all five loading animations, StrictMode timer cleanup, and synchronous reentry.
- Browser checks covered mobile-width layout and click counts. Document width did not exceed the viewport; the default button height measured 48px.

Remaining acceptance: React 18 compatibility matrix, Firefox/WebKit, native devices, Next.js integration, and exhaustive Vue/React visual parity. The package has not been published to npm; the documentation site has not been deployed.
