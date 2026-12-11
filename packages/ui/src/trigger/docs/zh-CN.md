# 自定义浮层

```tsx
import { useId, useState } from "react";

export default function DeliveryDetails() {
  const id = useId();
  const [atPointer, setAtPointer] = useState(false);
  return <section>
    <label>
      <input type="checkbox" checked={atPointer} onChange={event => setAtPointer(event.target.checked)} />
      右键点击时在指针处打开
    </label>
    <MpTrigger key={String(atPointer)} trigger={atPointer ? "contextMenu" : "click"} alignPoint={atPointer}
      placement="bottom-start" popupOffset={atPointer ? 0 : 8}
      renderReference={({ open, bindReference }) => (
        <div>
          <button type="button" {...bindReference({ "aria-expanded": open, "aria-controls": open ? id : undefined })}>
            配送详情
          </button>
        </div>
      )}
      content={<div id={id} role="group" aria-label="配送信息"
        style={{ background: "Canvas", color: "CanvasText", padding: 12, border: "1px solid" }}>
        预计两个工作日送达。
      </div>} />
  </section>;
}
```

可从包根入口或组件子路径导入 `triggerProps`。使用 `Trigger.setPropsDefaults` 设置默认值，实例的显式属性优先。

默认设置下，两个同级菜单都已打开时，在最上层菜单的触发元素上点击或按 Enter、空格、↑、↓，会关闭前一个菜单。键盘切换要求目标带有 `aria-haspopup="menu"`，并会保留文本框里的编辑操作。触发元素位于主文档、弹层挂载到同源 iframe 时，在弹层内按 Escape 会将焦点还给触发元素；在该 iframe 的其他区域按 Escape 会保留弹层。

受控的聚焦触发器在一次外部点击中失去焦点时，只请求一次关闭。如果应用保留弹层，下一次独立点击仍会触发关闭请求。同时使用 `hover` 和 `focus` 时，焦点留在弹层内可继续操作，即使指针已经移开。

通过 `popupStyle` 设置定位层的样式，通过 `animationName` 指定内层的过渡类名。可以用 `duration={{ enter: 100, leave: 150 }}` 分别指定进入和退出的毫秒数。退出期间重新打开会保留原内容，取消的退出不会触发 `onClosed`。

如需针对翻转后的位置设置样式，可在定位层使用 `[trigger-placement="top-start"]` 选择器。服务端先输出指定方向，浏览器测量后会更新为实际方向。

可用 `TriggerInstance` 声明触发器 ref 的类型。保存的 `getReference` 和 `focusReference` 方法始终使用当前锚点，包括通过属性选择器切换的锚点。卸载后，`getReference()` 返回 `undefined`。
