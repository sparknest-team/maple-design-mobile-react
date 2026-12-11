import { useId, useState } from "react";
import type { DatePopupOptions } from "@maple-design/ui-react/date";

const popupProps: DatePopupOptions = {
  placement: "top-start",
  popupTranslate: [0, -8],
  popupContainer: false,
  clickOutsideToClose: false,
};

export default function PopupPlacement() {
  const [open, setOpen] = useState(false);
  const noteId = useId();
  return (
    <section aria-label="配送日期">
      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <MpDate
          aria-label="配送日期" placeholder="配送日期"
          defaultValue={"2026-12-04"}
          editMode="direct"
          open={open}
          onOpenChange={setOpen}
          popupProps={popupProps}
        />
        <button type="button" aria-describedby={noteId} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "关闭面板" : "打开面板"}
        </button>
      </div>
      <p id={noteId}>空间足够时，面板在字段上方留出 8 像素，并挂载在当前示例内。</p>
      <p role="status">{open ? "已打开" : "已关闭"}</p>
    </section>
  );
}
