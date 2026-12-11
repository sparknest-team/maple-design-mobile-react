import { useState } from "react";
import type { UploadRejectedFile, UploadRejectedReason } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

export default function Validation() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  const [rejected, setRejected] = useState<UploadRejectedFile[]>([]);
  const reasons: Record<UploadRejectedReason, string> = {
    accept: "Images only", "before-add": "File was rejected", "before-read": "Reading was declined",
    "max-file-size": "Maximum 2 MiB per image", "max-total-size": "Total size limit exceeded", "max-files": "At most three images", "read-error": "Reading failed",
  };
  return (
    <section>
      <MpUpload aria-label="Image attachments" accept="image/*" multiple draggable maxFiles={3} maxFileSize={2 * 1024 * 1024}
        listType="picture" autoUpload={false} onRejected={setRejected} />
      <output aria-live="polite">{rejected.map(({ file, reason }) => file.name + ": " + reasons[reason]).join(" · ")}</output>
    </section>
  );
}
