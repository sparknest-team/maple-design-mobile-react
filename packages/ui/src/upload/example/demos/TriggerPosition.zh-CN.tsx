import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
);

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "路线图.svg", type: "image/svg+xml", url: map, status: "success", percent: 100 },
];

export default function TriggerPosition() {
  const [before, setBefore] = useState(false);
  const [rtl, setRtl] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap size={12}>
        <MpCheckbox checked={before} onValueChange={next => setBefore(next === true)}>
          入口放在文件列表前
        </MpCheckbox>
        <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>
          从右向左阅读
        </MpCheckbox>
      </MpSpace>
      <div dir={rtl ? "rtl" : "ltr"}>
        <MpUpload aria-label="报销附件" defaultValue={sampleItems} triggerPosition={before ? "before" : "after"}
          multiple autoUpload={false} />
      </div>
    </MpSpace>
  );
}
