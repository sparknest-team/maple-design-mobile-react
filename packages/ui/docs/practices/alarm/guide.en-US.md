# Field Incident Dispatch

On-site mobile incident console combining a critical `MpNoticeBar`, one-thumb `MpActionSheet` triage commands, and a bottom `MpPopup` resolution log.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Critical blocker alert | `MpNoticeBar` (`status="danger"`) | Highlights unresolved P0 equipment shutdowns at the top of the screen |
| Quick triage menu | `MpActionSheet` | Offers one-hand commands to accept, trigger remote reset, or escalate |
| Repair log & timeline | `MpPopup` + `MpTextarea` + `MpTimeline` | Records field measurements and displays chronological fault history |

## Layout & Interaction Best Practices

1. **Separate quick response from closure notes**: Use `MpActionSheet` for instant acknowledgment while walking to the bay, and `MpPopup` for detailed closure notes.
2. **Front-load fault telemetry**: Show peak temperature or error codes directly on the card subtitle so engineers know what tools to bring.
