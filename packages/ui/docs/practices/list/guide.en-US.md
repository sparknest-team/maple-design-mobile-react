# Mobile Search List

Replaces wide desktop tables with a touch-friendly Search bar, status pills, SwipeCell cards, and a bottom Popup editor.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Search & status filter | `MpSearch` + `MpRadioGroup` | Full-width search input paired with single-tap status pills |
| Swipeable item cards | `MpSwipeCell` + `MpCard` + `MpTag` | Surfaces key identity and status while tucking archival actions into swipe drawers |
| Bottom sheet editor | `MpPopup` + `MpForm` | `placement="bottom"` sheet with `layout="horizontal" itemDivider` cell inputs |

## Layout & Interaction Best Practices

1. **Prefer vertical cards over horizontal scrolling tables**: Distill records to title, ID, status badge, and key metric for effortless thumb scanning.
2. **Recoverable empty state**: Always offer a one-tap reset action inside `MpEmpty` when filters match zero records.
