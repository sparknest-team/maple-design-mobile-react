# 滚轮选择器

从 `@maple-design/ui-react/picker` 命名导入 `Picker` 渲染组件，或调用 `showPicker` 打开底部弹层。引入 `@maple-design/ui-react/picker/style` 加载样式。

[可直接复制的配送时段示例](../example/demos/PickerDemo.zh-CN.tsx)

普通多列通过 `columns` 传入选项数组的数组。使用 `cascade` 时传入树形选项，默认子节点字段为 `children`。可用 `defaultValue` 设置初始值。变化、确认、取消回调依次收到值数组、索引数组和原始选项数组。每一列可以通过方向键、Home 和 End 选择可用项。

`showPicker(options)` 返回 Promise。确认和取消的结果分别含有 `state: "confirm"` 或 `state: "cancel"`，以及 `values`、`indexes`、`options`。调用 `showPicker.close()` 或打开另一个服务实例会使尚未处理的调用返回 `{ state: "close" }`。

组件 ref 提供 `confirm()` 和 `cancel()`。两者都读取调用时的选中值。动态选择器关闭期间或组件卸载后，之前保存的方法不会触发确认或取消事件。

## 地区级联选择

```tsx
import regions from "@maple-design/ui-react/json/area.json";

export default function DeliveryRegion() {
  return <MpPicker title="配送地区" cascade columns={regions}
    columnLabels={["省级行政区", "城市", "区县"]} />;
}
```

受控滚轮可将选中值数组传给 `value`，将其更新函数传给 `onValueChange`。选项确定时，`onChange` 先收到选中值、索引和选项。可用 `PickerEmits` 声明事件，用 `PickerSlots` 声明自定义工具栏内容。

外部保持同一个 `value` 数组时，滚轮保留当前候选值。传入新的 `value` 数组时同步滚轮。确认和取消都返回当前候选值。调整 `optionHeight`、`optionCount` 或 `columnsCount` 会停止滚动并保留仍可见的列，布局调整不会额外触发值变更。

## 键盘与减少动态效果

按 Tab 聚焦可用的滚轮列，用上、下方向键跳过禁用项，按 Home 或 End 跳到首个或末个可选项。没有可选项的列会退出 Tab 顺序。遵循减少动态效果的系统设置时，滚轮会跳过滚动动画并立即确定所选的候选项。

触摸滚动可以停在禁用项，并回调当前候选值。重新选中可用项后才能确认。点击禁用项时保持当前选值。
