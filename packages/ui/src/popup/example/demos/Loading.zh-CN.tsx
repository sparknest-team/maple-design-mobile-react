import { useState } from "react";

export default function Loading() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const beforeWait = () => new Promise<boolean>(resolve => setTimeout(() => resolve(true), 800));
  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <MpForm layout="vertical">
        <MpForm.Item label="加载状态">
          <MpSwitch aria-label="加载状态" value={loading} onChange={value => setLoading(value === true)} />
        </MpForm.Item>
      </MpForm>
      <MpButton style={{ minWidth: "min(150px, 100%)" }} onClick={() => setOpen(true)}>打开弹层</MpButton>
      <MpPopup style={{ minWidth: "min(217px, 100%)" }} open={open} onOpenChange={setOpen} loading={loading} beforeClose={beforeWait} aria-label="弹出层">
        <MpSpace direction="column">
          <p>业务控制加载</p>
          <MpButton onClick={() => setLoading(value => !value)}>切换加载</MpButton>
          <MpButton onClick={() => setOpen(false)}>关闭</MpButton>
        </MpSpace>
      </MpPopup>
      <p>通过开关设置加载状态。关闭手动加载后，点击遮罩，观察关闭守卫等待期间的加载反馈。</p>
    </MpSpace>
  );
}
