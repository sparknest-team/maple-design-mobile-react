# Cluster Policy Tuning

Adapts desktop left-tree / right-table policy consoles to mobile by replacing persistent sidebar trees with an **`MpCascader` scope picker**, inline `MpSwitch` cards, and a bottom `MpSlider` sheet.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Hierarchy scope picker | `MpForm` + `MpCascader` | Selects `Region -> Cluster` in a bottom sheet without stealing horizontal width |
| Scoped policy cards | `MpCard` + `MpSwitch` | Places instant enable/disable switches in `titleAction` |
| Touch threshold tuning | `MpPopup` + `MpSlider` | Adjusts temperature or SOC thresholds smoothly without opening the virtual keyboard |

## Layout & Interaction Best Practices

1. **Never squeeze a desktop sidebar tree onto a 375px screen**: Translate `Split + Tree` into a top `MpCascader` selector paired with vertical rule cards.
2. **Use `MpSlider` for bounded numeric thresholds**: Touch sliders make fine-tuning bounded percentages and thermal limits effortless on site.
