# Mobile Operations Board

Pocket operations console for station leads and on-call engineers combining pull-to-refresh, notice banners, a 2x2 KPI grid, and one-tap dispatch.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Gesture refresh & banner | `MpPullRefresh` + `MpNoticeBar` | Supports native pull-down refresh and surfaces urgent grid notices |
| Stacked header & scope | `MpPageHeader` + `MpRadioGroup` | Places description in `children` and filter pills in `footer` so titles never truncate |
| 2x2 KPI summary | `MpGrid` + `MpCard` + `MpStatistic` | Caps narrow mobile screens at 2 KPI cards per row for clean legibility |
| Load share & queue | `MpProgressGroup` + `MpCard` + `MpButton` | Summarizes capacity shares and allows single-thumb incident dispatch |

## Layout & Interaction Best Practices

1. **Never crowd header rows**: Stack `MpPageHeader` title, body description, and footer controls vertically on mobile rather than squeezing them onto one line.
2. **2-column mobile KPI cap**: Limit KPI grids to 2 columns on phones and highlight primary actions with `status="primary" variant="default"`.
