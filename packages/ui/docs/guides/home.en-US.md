Maple Design Mobile React (`@maple-design/ui-react`) is a mobile UI component library built with React 18 / 19, TypeScript, and Less, maintained by Shuai Meng and Jiaming Wu. As the mobile counterpart to [Cedar Design Web React](https://cedar.show/react/en-US/), both libraries align component APIs, interaction semantics, and four-layer Design Tokens.

## Key features

- **Dual-platform architecture**: Shares public prop conventions, callback contracts, empty-value semantics, and theme tokens with Cedar React
- **Touch-native interactions**: Built for mobile viewports, swipe gestures, wheel pickers, bottom sheets, and device safe areas
- **Modern on-demand tree-shaking**: Standard `package.json` `"exports"` subpaths paired with an official auto-import resolver and atomic CSS presets
- **Four-layer theme engine**: Semantic `--mp-sys-*` roles, built-in brand presets (`Themes.default` / `Themes.firefly`), OKLCH `Themes.fromSeed`, and scoped `<ThemeProvider>`
- **Bilingual & RTL ready**: Six built-in language packs, bidirectional `dir="rtl"` layout support, and strict TypeScript declarations
- **AI-ready documentation**: Ships `llms.txt`, standalone compilable TSX demos, and an MCP documentation server

## Cedar × Maple

Use [Cedar Design Web React](https://cedar.show/react/en-US/) for high-density desktop applications and [Maple Design Mobile React](/en-US/) for mobile web and hybrid WebView apps. Shared API conventions and semantic tokens carry familiar patterns across platforms while adapting layout density and interaction mechanics to each device class.

## Installation

```sh
pnpm add @maple-design/ui-react @maple-design/icons-react
```

## Ecosystem packages

| Package | Purpose |
| --- | --- |
| `@maple-design/ui-react` | Core mobile React components and theme stylesheets |
| `@maple-design/icons-react` | Tree-shakeable SVG React icon components |
| `@maple-design/resolver-react` | `unplugin-auto-import` resolver for components and icons |
| `@maple-design/preset-unocss-react` | UnoCSS preset with `mp-` utility prefix |
| `@maple-design/preset-tailwindcss-react` | Tailwind CSS v3 / v4 preset with `mp-` / `mp:` prefix |
| `@maple-design/touch-emulator-react` | Desktop mouse-to-touch event emulator for desktop previews |

## Contributors

- Shuai Meng
- Jiaming Wu

## License

MIT.
