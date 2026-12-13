import { useState } from "react";
import type { UploadListType, UploadFileItem } from "@maple-design/ui-react/upload";

const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
);

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "路线图.svg", type: "image/svg+xml", url: map, status: "success", percent: 100 },
];

export default function ListTypes() {
  const [type, setType] = useState<UploadListType>("text");
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="列表样式">
          <MpRadioGroup
            aria-label="列表样式"
            variant="enclosed"
            size="sm"
            value={type}
            options={[
              { label: "文本", value: "text" },
              { label: "图片列表", value: "picture" },
              { label: "图片卡片", value: "picture-card" },
            ]}
            onValueChange={next => {
              if (next === "text" || next === "picture" || next === "picture-card") setType(next);
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpUpload aria-label="报销附件" defaultValue={sampleItems} listType={type} multiple autoUpload={false} />
    </MpSpace>
  );
}
