# Mobile Resource Cards

Single-column mobile equipment cards for supercharge clusters and microgrid units featuring live load bars, dispatch switches, and telemetry sheets.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Search & filter bar | `MpSearch` + `MpRadioGroup` | Stacks search and segmented status pills cleanly for thumb reach |
| Equipment card stream | `MpCard` + `MpTag` + `MpProgress` + `MpSwitch` | Keeps full device names readable alongside utilization bars |
| Telemetry bottom sheet | `MpPopup` + `MpCell` | Opens detailed gateway metrics in a bottom sheet without losing scroll position |

## Layout & Interaction Best Practices

1. **Single-column cards on narrow viewports**: Keep interactive equipment cards full-width on phones so titles, switches, and progress bars never cramp.
2. **Separate toggle and navigation zones**: Place the dispatch `MpSwitch` inside the card body and inspection buttons in the footer to avoid mis-taps.
