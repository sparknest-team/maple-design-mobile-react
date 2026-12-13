import { useRef, useState } from "react";
import type { UploadFileItem, UploadInstance } from "@maple-design/ui-react/upload";

export default function ExternalTrigger() {
  const [after, setAfter] = useState(false);
  const [files, setFiles] = useState<UploadFileItem[]>([{
    uid: "sample", name: "landscape.svg", type: "image/svg+xml", status: "success", percent: 100,
    url: "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="skyblue"/><path d="M0 80L42 22L100 80Z" fill="seagreen"/></svg>'),
  }]);
  const uploader = useRef<UploadInstance>(null);
  const choose = <MpButton variant="outline" onClick={() => void uploader.current?.chooseFile()}>选择报销附件</MpButton>;
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="按钮位置">
          <MpRadioGroup
            aria-label="按钮位置"
            variant="enclosed"
            size="sm"
            value={after ? "after" : "before"}
            options={[
              { label: "列表之前", value: "before" },
              { label: "列表之后", value: "after" },
            ]}
            onValueChange={next => setAfter(next === "after")}
          />
        </MpFormItem>
      </MpForm>
      {!after && choose}
      <MpUpload ref={uploader} aria-label="报销附件" listType="picture" value={files} onChange={setFiles}
        showUploadButton={false} autoUpload={false} multiple />
      {after && choose}
    </MpSpace>
  );
}
