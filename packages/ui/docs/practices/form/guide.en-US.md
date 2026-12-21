# Mobile Step Form

Combines a 3-step horizontal `MpSteps` bar (using Maple's default bottom-centered labels without truncating business copy), a horizontal `itemDivider` cell form, draft recovery, and weak-network retry.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Stacked header & drafts | `MpPageHeader` + `MpButton` | Preserves the full page title while placing draft actions cleanly in `footer` |
| 3-step horizontal bar | `MpSteps` | Maple defaults `contentPlacement="bottom"` with equal-width columns—ideal for 3 steps |
| Mobile cell form | `MpForm` (`layout="horizontal" itemDivider`) | Pairs `variant="standard"` inputs with `MpPeopleSelect` for cohesive row alignment |
| Review & roadmap sheet | `MpCell` + `MpAlert` + `MpPopup` | Summarizes inputs in `MpCell` rows and offers an optional vertical roadmap sheet |

## Layout & Interaction Best Practices

1. **Cap horizontal mobile wizards at 3 steps**: Keep horizontal steps to 2–3 concise stages; provide a vertical `MpPopup` roadmap when detailed stage notes are needed.
2. **Consistent cell-form styling**: Combine `layout="horizontal" itemDivider` with `variant="standard"` inputs so text fields match picker rows seamlessly.
