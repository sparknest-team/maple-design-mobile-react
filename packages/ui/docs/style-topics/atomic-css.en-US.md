## Import styles and compose utilities

Import `@maple-design/ui-react/utilities/style` for the library's theme variables and semantic utilities. For a page that also uses library components, `@maple-design/ui-react/style` loads the full stylesheet. Use `mp-surface-raised` for a card surface, `mp-content-primary` for primary text, `mp-content-secondary` for supporting copy and `mp-elevation--2` for a shadow.

Use application CSS for layout, sizing and responsive breakpoints. The example uses CSS Grid to arrange cards by available width and reads its gap from `--mp-sys-space-4`. In an UnoCSS or Tailwind project, configure your application utilities to use that same custom property and keep the library stylesheet imported.
