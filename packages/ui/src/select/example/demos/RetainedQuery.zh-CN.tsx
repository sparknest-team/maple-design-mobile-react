import { useState } from "react";

export default function RetainedQuery() {
  const [open, setOpen] = useState(false);
  const [popup, setPopup] = useState(false);
  const [retainInputValue, setRetainInputValue] = useState(true);

  return <section>
    <label>
      <input type="checkbox" checked={retainInputValue}
        onChange={event => setRetainInputValue(event.target.checked)}/>
      保留搜索词
    </label>
    <label>
      <input type="checkbox" checked={popup} disabled={open} onChange={event => setPopup(event.target.checked)}/>
      使用弹窗编辑
    </label>
    <MpSelect editMode={popup ? "popup" : "direct"} aria-label="搜索配送站点" open={open} onOpenChange={setOpen}
      defaultValue="港湾" filterable={{ retainInputValue }} options={["港湾", "码头", "山丘"]}/>
    <button type="button" onClick={() => setOpen(false)} disabled={!open}>收起菜单</button>
  </section>;
}
