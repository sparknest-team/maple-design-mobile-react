import { useRef, useState } from "react";

export default function DialogPortalDirection() {
  const source = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

  function toggleDirection() {
    const element = source.current;
    if (element) element.dir = element.dir === "rtl" ? "ltr" : "rtl";
  }

  return <section>
    <div ref={source} dir="rtl">
      <MpButton onClick={() => setOpen(true)}>编辑配送备注</MpButton>
      {target && <MpDialog open={open} onOpenChange={setOpen} popupContainer={target} title="配送备注"
        confirmButtonText="保存" cancelButtonText="取消" closeButtonAriaLabel="关闭对话框">
        <label>备注 <MpInput editMode="direct" defaultValue="请放在前台" /></label>
        <MpButton size="sm" onClick={toggleDirection}>切换阅读方向</MpButton>
      </MpDialog>}
    </div>
    <div ref={setTarget} dir="ltr" />
  </section>;
}
