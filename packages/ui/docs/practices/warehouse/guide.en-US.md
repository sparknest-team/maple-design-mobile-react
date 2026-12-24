# Warehouse and asset flow

Handheld warehouse workflow for scanning battery or spare-part serial numbers, verifying outbound manifests, and logging packaging exceptions via `ActionSheet`.

## Recommended components

- **Scan and manual fallback**: `Search` + quick scan trigger button
- **Manifest progress**: `Grid` + `Statistic` + `Section` + `Cell`
- **Exception reporting**: `ActionSheet`

## Use the example in your app

Standalone React component built with `@maple-design/ui-react`. Wire `verifySn` to your camera barcode scanner or PDA hardware key event.
