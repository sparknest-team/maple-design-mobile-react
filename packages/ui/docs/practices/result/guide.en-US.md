# Mobile Results & Recovery

Uses horizontally scrollable `MpTabs` (`variant="capsule"`) for 4+ status presets alongside full-width (`block`) recovery buttons and `MpCell` receipt metadata.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Scrollable status pills | `MpTabs` (`variant="capsule"`) | Handles 4+ full-length labels smoothly on narrow screens without wrapping |
| Outcome illustration | `MpResult` | Communicates `success`, `warning`, `403`, and `500` outcomes clearly |
| Receipt & block CTAs | `MpCell` + `MpButton` (`block`) | Stacks primary solid CTA above secondary outline navigation for thumb reach |

## Layout & Interaction Best Practices

1. **Prefer capsule Tabs for 4+ long labels**: Avoid squeezing 4+ multi-word options into a single-row segmented control on 375px screens.
2. **Full-width stacked CTAs**: Use `block` buttons with `status="primary" variant="default"` on the primary recovery action.
