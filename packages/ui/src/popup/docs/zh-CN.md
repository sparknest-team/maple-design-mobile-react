# 配送说明

面板打开时会获得焦点。如果在入场动画期间焦点回到打开面板的按钮，面板会在 `onOpened` 前重新获得焦点。若已聚焦面板内的控件或页面上的其他控件，该控件会保留焦点。

从标题向下拖动、按 Escape、点击遮罩或使用关闭按钮，都可以关闭此底部弹层。

```tsx
import { useState } from "react";

export default function DeliverySheet() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>查看配送说明</button>
      <MpPopup open={open} onOpenChange={setOpen} placement="bottom" swipeToClose
        safeAreaInsetBottom aria-label="配送说明">
        {({ close }) => (
          <section style={{ padding: 20 }}>
            <h2 data-popup-swipe-handle="">配送说明</h2>
            <p>请在北门出示取件码。</p>
            <button type="button" onClick={() => void close()}>知道了</button>
          </section>
        )}
      </MpPopup>
    </>
  );
}
```

查看[完整示例](examples.zh-CN.md)。

[API 参考](api.zh-CN.md)
