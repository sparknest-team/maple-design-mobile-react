# Ellipsis

```tsx
export default function DeliveryNote() {
  return <div style={{width: "12em"}}>
    <MpEllipsis lineClamp={2} expandTrigger="click">
      Your parcel will arrive on Friday. The courier will ring the doorbell and ask for a signature. You can change your delivery preferences before dispatch.
    </MpEllipsis>
  </div>;
}
```

## Expansion and tooltip behavior

| Prop | Behavior |
| --- | --- |
| `lineClamp` | Accepts a finite number or numeric string of at least 1. Fractional values round down. Omitting the prop selects single-line truncation. |
| `expandTrigger` | Set to `"click"` to enable click, Enter and Space. |
| `expand`, `onExpandChange` | Pass the current state and handle requests to change it in the parent. |
| `defaultExpand` | Sets the initial state for an uncontrolled instance. Defaults to false. |
| `tooltip` | Defaults to true. Pass false to disable the tooltip, or supply Tooltip options such as `trigger` and `placement`. |
| `tooltipContent` | Supplies custom tooltip content. When omitted, the tooltip uses its configured content, then the body text. |

The tooltip supports focus even when all the text fits. The ref, class and inline styles apply to the text container. The component exports `EllipsisProps`, `EllipsisExpandTrigger` and `EllipsisInstance`.
