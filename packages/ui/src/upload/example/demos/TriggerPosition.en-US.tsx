import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
);

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "Route map.svg", type: "image/svg+xml", url: map, status: "success", percent: 100 },
];

export default function TriggerPosition() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  const [before, setBefore] = useState(false);
  const [rtl, setRtl] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap size={12}>
        <MpCheckbox checked={before} onValueChange={next => setBefore(next === true)}>
          Put the picker before the list
        </MpCheckbox>
        <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>
          Read from right to left
        </MpCheckbox>
      </MpSpace>
      <div dir={rtl ? "rtl" : "ltr"}>
        <MpUpload aria-label="Expense attachments" defaultValue={sampleItems} triggerPosition={before ? "before" : "after"}
          multiple autoUpload={false} />
      </div>
    </MpSpace>
  );
}
