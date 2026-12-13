import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
);

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "Route map.svg", type: "image/svg+xml", url: map, status: "success", percent: 100 },
];

export default function States() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  const [mode, setMode] = useState("editable");
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Attachment state">
          <MpRadioGroup
            aria-label="Attachment state"
            variant="enclosed"
            size="sm"
            value={mode}
            options={[
              { label: "Editable", value: "editable" },
              { label: "Readonly", value: "readonly" },
              { label: "Disabled", value: "disabled" },
              { label: "Reading mode", value: "reading" },
            ]}
            onValueChange={next => setMode(String(next ?? "editable"))}
          />
        </MpFormItem>
      </MpForm>
      <MpUpload aria-label="Expense attachments" defaultValue={sampleItems} readOnly={mode === "readonly"}
        disabled={mode === "disabled"} readPretty={mode === "reading"} listType="picture" showDownloadButton autoUpload={false} />
    </MpSpace>
  );
}
