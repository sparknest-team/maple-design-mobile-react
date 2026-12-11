## Typography Style Reference

Import `@maple-design/ui-react/style` for typography and color styles. Use native HTML elements for headings, paragraphs and supporting text, then apply utility classes and CSS variables for type size and color.

### Text Color Utility Classes

Each utility class reads its corresponding `--mp-color-text-*` theme variable:

| Class | Theme Variable | Use |
| --- | --- | --- |
| `mp-text-1` | `--mp-color-text-1` | Primary heading and body text color. |
| `mp-text-2` | `--mp-color-text-2` | Secondary body and label text color. |
| `mp-text-3` | `--mp-color-text-3` | Tertiary supporting caption color. |
| `mp-text-4` | `--mp-color-text-4` | Muted placeholder or disabled text color. |

### Font Size CSS Variables

Reference the library type scale with CSS `var()`:

| Variable | Default | Use |
| --- | --- | --- |
| `--mp-font-size-xs` | `10px` | Extra-small caption and badge type size. |
| `--mp-font-size-sm` | `12px` | Small supporting text and secondary label size. |
| `--mp-font-size-md` | `14px` | Default body text size. |
| `--mp-font-size-lg` | `16px` | Emphasized body and subheading size. |
