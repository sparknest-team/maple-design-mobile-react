## Stylesheet Entry

Import `@maple-design/ui-react/style` or `@maple-design/ui-react/style.css` at your application entry point for component styles, theme variables and built-in utility classes. To use the utilities and their foundation variables on their own, import `@maple-design/ui-react/utilities/style` or `@maple-design/ui-react/utilities/style.css`.

### Color, Surface and Elevation Utility Classes

Use `ThemeProvider` to scope light mode, dark mode or CSS variable overrides to a region; utility classes within that region read the local variables. Elevation levels `mp-elevation--0` through `mp-elevation--24` are available.

| Utility | Description |
| --- | --- |
| `mp-text-1` | Primary content text color utility. |
| `mp-text-2` | Secondary content text color utility. |
| `mp-text-3` | Tertiary supporting text color utility. |
| `mp-text-4` | Quaternary subtle or disabled text color utility. |
| `mp-bg-1` | Primary surface background utility. |
| `mp-bg-2` | Secondary elevated or grouped surface background utility. |
| `mp-elevation--0` | Zero-shadow elevation utility (levels up to `mp-elevation--24` are available). |

### System Typography CSS Variables

In your application styles, use system typography variables to configure type size and weight:

| Variable | Description |
| --- | --- |
| `--mp-sys-font-size-lg` | Large system font-size token. |
| `--mp-sys-font-weight-semibold` | Semibold system font-weight token. |
