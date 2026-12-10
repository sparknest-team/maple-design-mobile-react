import { useState } from "react";

export default function PopoverRetainedDraft() {
  const [reset, setReset] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={reset} onChange={event => setReset(event.target.checked)} /> 关闭后卸载内容</label>{" "}
      <MpPopover title="配送草稿" popupContainer={false} unmountOnClose={reset}
        content={<label>草稿文本 <input defaultValue="使用侧门" /></label>}>
        <button type="button">打开配送草稿</button>
      </MpPopover>
    </section>
  );
}
