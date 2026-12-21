# Field Shift Execution

Complements the desktop `Scheduler` planning canvas with an engineer-focused mobile shift execution list featuring touch safety checklists and **`MpSignature` handwritten sign-off**.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Shift day toggle | `MpRadioGroup` (`variant="enclosed"`) | Switches cleanly between today's active shifts and tomorrow's preview |
| Shift execution cards | `MpCard` + `MpTag` + `MpButton` | Surfaces time window, target station, and inspection type clearly |
| Checklist & signature | `MpPopup` + `MpCheckbox` + `MpSignature` | Requires all safety checks and a handwritten signature before archiving |

## Layout & Interaction Best Practices

1. **Complementary desktop vs. mobile roles**: Plan multi-crew calendars on desktop; execute sequential checklists and capture signatures on mobile.
2. **Enforce compliance gates**: Require every safety checkbox and signature stroke before marking an on-site inspection complete.
