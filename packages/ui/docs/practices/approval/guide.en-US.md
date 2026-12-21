# Mobile Approvals

Thumb-friendly mobile sign-off flow pairing **vertical `MpSteps`** (showing reviewer names and timestamps cleanly) with a bottom `MpPopup` rejection form and `MpSafeArea` action bar.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Request switcher | `MpTabs` (`variant="capsule"`) | Switches pending requests cleanly on narrow screens without deep scrolling |
| Vertical sign-off trail | `MpSteps` (`orientation="vertical"`) | Accommodates reviewer names, timestamps, and comments without text clipping |
| Rejection & safe area | `MpPopup` + `MpTextarea` + `MpSafeArea` | Requires explicit rejection rationale and respects bottom gesture insets |

## Layout & Interaction Best Practices

1. **Always use vertical steps when showing reviewer notes**: Vertical steps display full reviewer names and comments cleanly on mobile viewports.
2. **Protect bottom sign-off controls with `MpSafeArea`**: Wrap bottom decision bars with `edges={["bottom"]}` so buttons clear home-indicator gestures.
