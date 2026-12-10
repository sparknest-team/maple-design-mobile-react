# Overlay

Overlay 默认挂载到文档 body。popupContainer 可传选择器、元素或 false，传 false 时原地渲染。受控模式使用 open 和 onOpenChange，非受控模式使用 defaultOpen。顶层处理 Escape 和背景点击；在背景本身按下并点击才触发关闭。可通过 escToClose 和 overlayClosable 分别关闭这两种行为。滚动锁持续到离场过渡结束。unmountOnClose 设为 false 可在关闭后保留子内容状态。

```tsx
import { useRef, useState } from "react";

export default function ShippingBackdrop() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        type="button"
        ref={opener}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        查看配送说明
      </button>
      <MpOverlay
        open={open}
        onOpenChange={setOpen}
        onClosed={() => opener.current?.focus()}
      >
        <section
          aria-label="配送说明"
          style={{ background: "Canvas", color: "CanvasText", padding: 20 }}
        >
          <p>配送进度将通过邮件通知。</p>
          <button type="button" autoFocus onClick={() => setOpen(false)}>
            关闭配送说明
          </button>
        </section>
      </MpOverlay>
    </>
  );
}
```
