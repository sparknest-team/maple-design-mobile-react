import { useState } from "react";

export default function Swipe() {
  const [open, setOpen] = useState(false);
  const [swipes, setSwipes] = useState(0);
  return (
    <section>
      <MpButton size="sm" onClick={() => setOpen(true)}>打开下拉关闭示例</MpButton>
      <output aria-live="polite">下拉关闭次数 {swipes}</output>
      <MpPopup open={open} onOpenChange={setOpen} placement="bottom" swipeToClose swipeThreshold={60}
        safeAreaInsetBottom aria-label="下拉这个标题" onSwipeClose={() => setSwipes(value => value + 1)}>
        {({ close }) => <section style={{ padding: 24 }}>
          <h2 data-popup-swipe-handle="">下拉这个标题</h2>
          <p>从标题向下拖动至少 60 像素。</p>
          <label>配送备注 <MpInput editMode="direct" /></label>
          <MpButton size="sm" onClick={() => void close()}>关闭弹层</MpButton>
        </section>}
      </MpPopup>
    </section>
  );
}
