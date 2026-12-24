Code Block component, used for code highlighting.

### Providing a syntax highlighter

- `Code` does not bundle a syntax highlighter. Provide one that implements `codeToHtml` through `HighlighterProvider`.
- Shiki is a recommended integration, not a required dependency. You do not need to install Shiki if your project already has a compatible highlighter.

### Optional: Use Shiki

If you choose [Shiki](https://shiki.tmrs.site/), install it in your application with `pnpm add shiki`, `npm install shiki`, or `yarn add shiki`. See the Shiki documentation for [available themes](https://shiki.tmrs.site/themes) and other configuration options.

The examples below use Shiki only to demonstrate how highlighting is injected into `HighlighterProvider`; `Code` is not coupled to Shiki.

## Basic examples

### Basic Usage

Without a highlighter, or if highlighting fails, escaped source remains readable. Only the latest asynchronous result is used. The converter returns HTML that is rendered directly, so its output must be trusted. `wordWrap` controls wrapping on overflow; Code has no component events, slots, or public methods.

<demo src="../example/demos/CodeBasic.en-US.tsx"></demo>

## Layout and arrangement

### Word Wrap

Set `wordWrap` to support automatic line wrapping when code overflows.

<demo src="../example/demos/CodeWordWrap.en-US.tsx"></demo>
