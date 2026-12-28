## Typography Style Reference

Import `@maple-design/ui-react/style` for typography and color styles. Use native HTML elements for headings, paragraphs and supporting text, then apply utility classes and CSS variables for type size and color.

### Text Color Utility Classes

Each utility class reads its corresponding `--mp-color-text-*` theme variable:

| Class | Theme Variable | Use |
| --- | --- | --- |
| `mp-content-primary` | `--mp-sys-color-content-primary` | Primary heading and body text color. |
| `mp-content-secondary` | `--mp-sys-color-content-secondary` | Secondary body and label text color. |
| `mp-content-tertiary` | `--mp-sys-color-content-tertiary` | Tertiary supporting caption color. |
| `mp-content-decorative` | `--mp-sys-color-content-decorative` | Muted placeholder or disabled text color. |

### Font Size CSS Variables

Reference the library type scale with CSS `var()`:

| Variable | Default | Use |
| --- | --- | --- |
| `--mp-font-size-xs` | `10px` | Extra-small caption and badge type size. |
| `--mp-font-size-sm` | `12px` | Small supporting text and secondary label size. |
| `--mp-font-size-md` | `14px` | Default body text size. |
| `--mp-font-size-lg` | `16px` | Emphasized body and subheading size. |
