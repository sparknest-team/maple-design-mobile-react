# Depot Asset Handover

Pocket inventory console for station lockers and swap depots featuring a 2-column KPI summary, simulated barcode scan restocking, and a bottom-sheet outbound requisition form.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Pocket stock KPIs | `MpGrid` + `MpCard` + `MpStatistic` | Summarizes total units and low-stock warnings in a clean 2-column row |
| Stock health cards | `MpCard` + `MpProgress` + `MpTag` | Pairs available units with capacity ratios and warning badges |
| Scan & requisition | `MpButton` + `MpPopup` + `MpInputNumber` | Provides one-tap barcode restock and caps outbound draws at available stock |

## Layout & Interaction Best Practices

1. **Keep scan entry thumb-accessible**: Place the simulated scan button in the `MpPageHeader` footer for instant single-hand access in the warehouse aisle.
2. **Hard-cap requisition quantities**: Bind `MpInputNumber` `max` to current available stock so negative balances are impossible.
