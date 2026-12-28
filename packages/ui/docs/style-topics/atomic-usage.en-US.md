## Rows, spacing and text truncation

Import `@maple-design/ui-react/utilities/style`, then use `mp-surface-muted` for a row background and `mp-content-primary` and `mp-content-secondary` for the title and status. Use `--mp-sys-space-4` for the gap within the row.

Put a long title in a flexible item when the container can become narrow. Combine `min-width: 0` with `white-space: nowrap`, `overflow: hidden` and `text-overflow: ellipsis` to show an ellipsis while the status keeps its width.
