单元格左右滑动以显示操作按钮，常用于列表删除、收藏等场景。

## 基础示例

### 基本使用

向左滑动单元格，显示右侧操作。`name` 是业务标识，不会渲染为文字；它会通过 `onOpen`、`onClose` 事件和 `beforeClose` 回调返回。显示内容请放在 `children` 中，例如 `<MpCell title="订单标题" />`。下方示例展示事件返回的 `name` 和 `position`。

<demo src="../example/demos/SwipeCellDemo.zh-CN.tsx"></demo>

## 方向与操作区域

### 左右两侧

<demo src="../example/demos/SwipeCellSides.zh-CN.tsx"></demo>

## 异步关闭控制

### 关闭前确认

`MpDialog.confirm(...)` 返回动作值，只有 `confirm` 允许收起；取消或关闭返回 `false`，保留已展开的操作区。普通示例中的“删除”只演示关闭动作，业务删除需自行处理。

`beforeClose` 等待期间显示加载反馈并标记 `aria-busy`；拒绝或失败后恢复，重复提交不再启动同一操作。普通事件返回的 Promise 不参与加载。守卫失败通过 `onGuardError` 通知，`close()` 结束等待并保持展开，不再向调用方抛出拒绝；新手势可取消旧关闭请求。

<demo src="../example/demos/SwipeCellGuard.zh-CN.tsx"></demo>

### 可访问性

- 操作区按钮应自带可读文本或 `aria-label`。
- 禁用时设置 `disabled`，组件不再响应滑动。收起或另一侧展开时，隐藏操作区不可聚焦；收起时若焦点在操作区，会回到展开时的焦点，无法回到原位置时落到单元格容器。
- 可在单元格外放置 Button，通过实例 `open("right")` 展开；在包含单元格的元素上监听 Escape 并调用 `close()`。关闭仍受 `beforeClose` 控制，业务应为动作本身提供可读名称。

键盘操作组合示例：

```tsx
import { useRef } from "react";
import type { SwipeCellInstance } from "@maple-design/ui-react/swipe-cell";

export default function AccessibleSwipeCell() {
  const cell = useRef<SwipeCellInstance>(null);
  return (
    <div
      onKeyDown={(event) => {
        if (event.key === "Escape") void cell.current?.close();
      }}
    >
      <MpButton onClick={() => cell.current?.open("right")}>展示操作</MpButton>
      <MpSwipeCell ref={cell} right={<MpButton>归档</MpButton>}>
        <div>订单</div>
      </MpSwipeCell>
    </div>
  );
}
```

## 加载与等待

### 受控加载

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `loading` | 业务显式控制的加载状态 | `boolean` | `false` |

外部 `loading` 暂停关闭／切换操作；内部 `beforeClose` 守卫等待与它合并展示。

通过 `loading` 显式展示等待；普通事件返回值不参与加载。`beforeClose` 守卫按其契约管理内部等待状态。

<demo src="../example/demos/SwipeCellLoading.zh-CN.tsx"></demo>

左右为物理方向。宽度可设 `auto` 或有限数字／数字字符串，单位为 px；负值及非有限或非法数值按 0 处理。`auto` 会在打开前重新测量，并在支持 ResizeObserver 时跟随操作区尺寸变化。外部触摸可请求关闭；鼠标在外部点击不会自动关闭。`onClick` 只通知 `cell`、`left` 或 `right`，`outside` 仅作为关闭原因。
