Maple provides official UnoCSS and Tailwind CSS presets (`@maple-design/preset-unocss-react` / `@maple-design/preset-tailwindcss-react`, prefix `mp-`) alongside the built-in semantic utility entry `@maple-design/ui-react/utilities/style` (which automatically includes `--mp-*` theme variables; full `@maple-design/ui-react/style` includes them as well). With UnoCSS, configure `presetMaple()` in `uno.config.ts` and import both the theme style entry and `import 'virtual:uno.css'` in `main.tsx` to use `mp-flex`, `mp-p-16`, `mp-text-md`, `mp-bg-primary`, and more.

Numeric spacing and sizing map directly to pixels (`1 = 1px`), such as `mp-p-8` (8px) and `mp-h-10` (10px); breakpoints are `sm` 768 / `md` 992 / `lg` 1200 / `xl` 1920.

## Basic examples

### Basic usage

<demo src="../example/basic.en-US.tsx"></demo>
