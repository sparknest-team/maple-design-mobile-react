import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

const map = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
);

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "Route map.svg", type: "image/svg+xml", url: map, status: "success", percent: 100 },
];

export default function CustomSurface() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  const [file, setFile] = useState<UploadFileItem>();
  return (
    <section>
      <MpUpload aria-label="Expense attachments" defaultValue={sampleItems} autoUpload={false} listType="picture"
        initialTriggerInteractive
        renderTrigger={({ chooseFile, disabled, describedBy }) => (
          <MpButton variant="outline" aria-describedby={describedBy} disabled={disabled} onClick={chooseFile}>
            Choose expense attachments
          </MpButton>
        )}
        renderRemoveButton={({ remove, file }) => (
          <MpButton size="xs" variant="text" status="danger" onClick={remove}>Remove {file.name}</MpButton>
        )}
        onPreview={(file, event) => { event.preventDefault(); setFile(file); }} />
      <MpDialog open={!!file} title={file?.name} footer={false} onOpenChange={value => { if (!value) setFile(undefined); }}>
        {file?.type?.startsWith("image/") && file.url ? <img src={file.url} alt={file.name} style={{ maxWidth: "100%" }} />
          : <p>{file?.name}</p>}
      </MpDialog>
    </section>
  );
}
