import { useState } from "react";

export default function PopoverRetainedDraft() {
  const [reset, setReset] = useState(false);
  return (
    <section>
      <MpCheckbox checked={reset} onValueChange={next => setReset(next === true)}>关闭后卸载内容</MpCheckbox>{" "}
      <MpPopover title="配送草稿" popupContainer={false} unmountOnClose={reset}
        content={<label>草稿文本 <MpInput editMode="direct" defaultValue="使用侧门" /></label>}>
        <MpButton size="sm">打开配送草稿</MpButton>
      </MpPopover>
    </section>
  );
}
