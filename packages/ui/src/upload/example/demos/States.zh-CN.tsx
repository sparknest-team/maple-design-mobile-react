import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
);

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "路线图.svg", type: "image/svg+xml", url: map, status: "success", percent: 100 },
];

export default function States() {
  const [mode, setMode] = useState("editable");
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="附件状态">
          <MpRadioGroup
            aria-label="附件状态"
            variant="enclosed"
            size="sm"
            value={mode}
            options={[
              { label: "可编辑", value: "editable" },
              { label: "只读", value: "readonly" },
              { label: "禁用", value: "disabled" },
              { label: "纯阅读", value: "reading" },
            ]}
            onValueChange={next => setMode(String(next ?? "editable"))}
          />
        </MpFormItem>
      </MpForm>
      <MpUpload aria-label="报销附件" defaultValue={sampleItems} readOnly={mode === "readonly"}
        disabled={mode === "disabled"} readPretty={mode === "reading"} listType="picture" showDownloadButton autoUpload={false} />
    </MpSpace>
  );
}
