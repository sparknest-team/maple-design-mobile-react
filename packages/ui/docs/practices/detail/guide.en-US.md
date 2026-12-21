# Mobile Business Detail

For 4+ stage business lifecycles or steps carrying timestamps and descriptions, use **vertical `MpSteps` (`orientation="vertical"`)** paired with `MpCell` rows and an audit `MpTimeline`.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Stacked mobile header | `MpPageHeader` + `MpTag` | Keeps title and status badge clean on row 1, placing order code and CTA in body/footer |
| Vertical lifecycle steps | `MpCard` + `MpSteps` (`orientation="vertical"`) | Displays 4+ stages with full titles and rich descriptions without horizontal crowding |
| Mobile key-value rows | `MpCard` + `MpCell` | Clean left-label / right-value rows optimized for narrow viewports |
| Checklist & audit trail | `MpTabs` + `MpCheckbox` + `MpTimeline` | Tracks on-site safety checks and chronological workflow mutations |

## Layout & Interaction Best Practices

1. **Use vertical steps for 4+ stages on mobile**: Vertical layout eliminates horizontal text squeezing and accommodates full descriptions cleanly.
2. **1-based `modelValue` sync**: `MpSteps` uses 1-based indexing; switch `status="finish"` once the final stage is reached.
