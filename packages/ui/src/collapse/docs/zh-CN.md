# 折叠面板

```tsx
export default function DeliveryQuestions() {
  return <MpCollapse accordion defaultValue={["delivery"]}>
    <MpCollapse.Item name="delivery" title="配送方式" headingLevel={3}>标准配送通常需要三天。</MpCollapse.Item>
    <MpCollapse.Item name="returns" title="退货政策" headingLevel={3}>收到商品后可申请退货。</MpCollapse.Item>
  </MpCollapse>;
}
```

查看[全部示例](examples.zh-CN.md)，包括嵌套面板、图标位置、边框、额外操作和批量切换。

## 公开 API

- `Collapse` 的 `defaultValue` 初始化自行管理的展开项。传入 `value` 后，调用方可在 `onValueChange(names)` 中接收并决定是否采用新值。`onChange(names, event)` 随后报告提议值和触发事件。`accordion` 模式最多展开一项，值仍为面板名称数组。
- `Collapse.Item` 与同一入口导出的 `CollapseItem` 等价。`name` 接收字符串或数字，`headingLevel` 接收 1 至 6，`region` 控制面板是否具有命名区域语义。聚焦标题后可按 Enter 或空格切换。
- `showExpandIcon` 由父级显式设置时覆盖单项。`expandIcon` 接收 `{ expanded, disabled, position }`，单项渲染器优先。`extra` 内的点击可执行独立操作。
- `destroyOnHide` 可设置在父级或单项。过渡结束后卸载已关闭的内容，过渡期间重新展开则保留内容。
- 类型 `CollapseInstance` 的 `toggleAll({ expand, skipDisabled })` 接收 `true`、`false` 或 `"inverse"`。跳过禁用面板时保留它们当前的展开状态。手风琴模式下此方法不会改变状态。
