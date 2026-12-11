# 文本省略

```tsx
export default function DeliveryNote() {
  return <div style={{width: "12em"}}>
    <MpEllipsis lineClamp={2} expandTrigger="click">
      包裹将于周五送达。快递员会按门铃，请收件人签收。如果需要更改配送时间或收件地址，请在发货前修改订单中的配送偏好。
    </MpEllipsis>
  </div>;
}
```

## 展开行为与提示内容

| 属性 | 用法 |
| --- | --- |
| `lineClamp` | 接受大于等于 1 的有限数字或数字字符串，小数向下取整。省略时截为单行。 |
| `expandTrigger` | 设置为 `"click"` 后，可点击或按 Enter、空格切换展开状态。 |
| `expand`、`onExpandChange` | 传入当前展开状态，并在父组件中处理用户发起的展开或收起请求。 |
| `defaultExpand` | 设置非受控实例的初始状态，默认为收起。 |
| `tooltip` | 默认为 true。传入 false 可关闭提示，也可传入 Tooltip 配置，例如 `trigger` 和 `placement`。 |
| `tooltipContent` | 自定义提示内容。省略时优先显示 Tooltip 配置中的内容，再回退到正文。 |

即使正文完全可见，也可通过焦点打开提示。ref、类名和行内样式作用于正文容器。可导入类型 `EllipsisProps`、`EllipsisExpandTrigger` 和 `EllipsisInstance`。
