import { useRef, useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

export default function ExternalQueue() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  const sequence = useRef(0);
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const uploading = files.some(file => file.status === "uploading");
  const retryable = files.some(file => file.status === "error" || file.status === "canceled");

  function addExample() {
    const id = ++sequence.current;
    const file = new File(["Local attachment"], "external-" + id + ".txt", { type: "text/plain" });
    setFiles(current => [...current, { uid: "external-" + id, name: file.name, file, status: "uploading", percent: 40 }]);
  }

  return (
    <MpSpace direction="column" size={12}>
      <p style={{ margin: 0 }}>The application manages upload progress. Files stay local.</p>
      <MpSpace wrap size={8}>
        <MpButton onClick={addExample}>Add sample file</MpButton>
        <MpButton status="primary" disabled={!uploading} onClick={() => setFiles(items => items.map(file =>
          file.status === "uploading" ? { ...file, status: "success", percent: 100 } : file))}>Complete upload</MpButton>
        <MpButton variant="outline" disabled={!retryable} onClick={() => setFiles(items => items.map(file =>
          file.status === "canceled" || file.status === "error" ? { ...file, status: "uploading", percent: 40 } : file))}>Retry upload</MpButton>
      </MpSpace>
      <MpUpload editMode="direct" value={files} autoUpload={false} showRetryButton={false}
        onChange={items => setFiles(items.map(file => file.status === "ready" ? { ...file, status: "uploading", percent: 40 } : file))} />
      <p role="status" style={{ margin: 0 }}>Queue: {files.map(file => file.name + ": " + file.status + " (" + file.percent + "%)").join(" · ") || "Empty"}</p>
    </MpSpace>
  );
}
