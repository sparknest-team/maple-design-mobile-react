import { useRef, useState } from "react";
import type { UploadFileItem, UploadInstance } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

export default function ExternalTrigger() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  const [after, setAfter] = useState(false);
  const [files, setFiles] = useState<UploadFileItem[]>([{
    uid: "sample", name: "landscape.svg", type: "image/svg+xml", status: "success", percent: 100,
    url: "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="skyblue"/><path d="M0 80L42 22L100 80Z" fill="seagreen"/></svg>'),
  }]);
  const uploader = useRef<UploadInstance>(null);
  const choose = <MpButton variant="outline" onClick={() => void uploader.current?.chooseFile()}>Choose expense attachments</MpButton>;
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Button position">
          <MpRadioGroup
            aria-label="Button position"
            variant="enclosed"
            size="sm"
            value={after ? "after" : "before"}
            options={[
              { label: "Before the list", value: "before" },
              { label: "After the list", value: "after" },
            ]}
            onValueChange={next => setAfter(next === "after")}
          />
        </MpFormItem>
      </MpForm>
      {!after && choose}
      <MpUpload ref={uploader} aria-label="Expense attachments" listType="picture" value={files} onChange={setFiles}
        showUploadButton={false} autoUpload={false} multiple />
      {after && choose}
    </MpSpace>
  );
}
