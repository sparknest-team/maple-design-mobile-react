# 评分

```tsx
import { useId, useState } from "react";

export default function DeliveryRating() {
  const id = useId();
  const [score, setScore] = useState<number | null>(2.5);
  return <MpFormItem label="配送评分" htmlFor={id}>
    <MpRate id={id} allowHalf clearable value={score} onValueChange={setScore} />
  </MpFormItem>;
}
```

## 评分行为

用 `value` 和 `onChange` 控制评分，或用 `defaultValue` 设置初始分数。开启 `allowHalf` 后步长为 0.5，点击靠近阅读起点的半颗图标即可选择半分。悬停时通过 `onHoverChange` 预览，移出后预览值归零。读屏软件读取已提交的分数。

聚焦后，上下键增减分数，左右键跟随阅读方向。Home 选择零分，End 选择满分。开启 `clearable` 后，再次点击当前分数会提交 `emptyValue`，默认是零。只读的评分仍可聚焦。

`count` 默认为五，接受大于零且不超过 1000 的数值，小数向下取整并至少显示一个图标。`grading` 固定显示五级表情。可通过 `icon`、`halfIcon` 和 `emptyIcon` 传入 React 组件替换图标，也可用 `character` 自定义符号。它接收从零开始的下标、从一开始的分值，以及该符号是否已完全选中。

从右向左阅读时，点击星形右半边可选半分，向左方向键增加评分。

在 `editMode="popup"` 模式下，调用 `ref.current?.focus()` 会请求打开编辑器，并在打开后聚焦评分控件。如果通过 `open` 控制展开状态，请在 `onOpenChange` 中处理请求。调用 `blur()` 会移开焦点，编辑器仍保持打开。

[自定义评分符号](../example/demos/RateAppearanceDemo.zh-CN.tsx) · [评分总数与清除](../example/demos/RateCountAndClear.zh-CN.tsx)

受控模式下，用 `onValueChange` 更新绑定值。它会在 `onChange` 之前收到本次操作提出的新值。

[API 参考](api.zh-CN.md)
