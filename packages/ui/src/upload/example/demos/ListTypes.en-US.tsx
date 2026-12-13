import { useState } from "react";
import type { UploadListType, UploadFileItem } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
);

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "Route map.svg", type: "image/svg+xml", url: map, status: "success", percent: 100 },
];

export default function ListTypes() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  const [type, setType] = useState<UploadListType>("text");
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="List layout">
          <MpRadioGroup
            aria-label="List layout"
            variant="enclosed"
            size="sm"
            value={type}
            options={[
              { label: "Text", value: "text" },
              { label: "Picture list", value: "picture" },
              { label: "Picture card", value: "picture-card" },
            ]}
            onValueChange={next => {
              if (next === "text" || next === "picture" || next === "picture-card") setType(next);
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpUpload aria-label="Expense attachments" defaultValue={sampleItems} listType={type} multiple autoUpload={false} />
    </MpSpace>
  );
}
