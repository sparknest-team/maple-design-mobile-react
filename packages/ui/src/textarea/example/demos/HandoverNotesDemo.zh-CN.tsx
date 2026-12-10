import { useRef, useState } from "react";
import type { TextareaHandle } from "@maple-design/ui-react/textarea";

export default function HandoverNotes() {
  const editor = useRef<TextareaHandle>(null);
  const [notes, setNotes] = useState<string | null>("检查货架");
  return (
    <>
      <p>
        Enter 换行。点击底部清空可恢复交接模板，确认后保存，Escape 保留原记录。
      </p>
      <button type="button" onClick={() => editor.current?.select()}>
        选中交接记录
      </button>
      <MpTextarea
        instanceRef={editor}
        aria-label="交接记录"
        editMode="popup"
        value={notes}
        onChange={setNotes}
        clearable
        defaultValue="核对交接清单"
        maxLength={80}
        showWordLimit
      />
      <output aria-live="polite" style={{ whiteSpace: "pre-line" }}>
        {notes ?? "暂无交接记录"}
      </output>
    </>
  );
}
