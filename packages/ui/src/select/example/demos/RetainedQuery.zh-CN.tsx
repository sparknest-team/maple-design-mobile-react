import { useState } from "react";

export default function RetainedQuery() {
  const [open, setOpen] = useState(false);
  const [popup, setPopup] = useState(false);
  const [retainInputValue, setRetainInputValue] = useState(true);

  return <section>
    <MpCheckbox checked={retainInputValue} onValueChange={next => setRetainInputValue(next === true)}>
      保留搜索词
    </MpCheckbox>
    <MpCheckbox checked={popup} disabled={open} onValueChange={next => setPopup(next === true)}>
      使用弹窗编辑
    </MpCheckbox>
    <MpSelect editMode={popup ? "popup" : "direct"} aria-label="搜索配送站点" open={open} onOpenChange={setOpen}
      defaultValue="港湾" filterable={{ retainInputValue }} options={["港湾", "码头", "山丘"]}/>
    <MpButton size="sm" onClick={() => setOpen(false)} disabled={!open}>收起菜单</MpButton>
  </section>;
}
