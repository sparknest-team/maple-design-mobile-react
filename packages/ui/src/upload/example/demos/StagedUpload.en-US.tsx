import { useState } from "react";
import { useUploader, type UploadFileItem, type UploadStatus } from "@maple-design/ui-react/upload";

const statuses: Partial<Record<UploadStatus, string>> = {
  ready: "Ready", uploading: "Uploading", success: "Uploaded", error: "Upload failed",
};

function localMap(name: string, color: string) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="24"><rect width="32" height="24" fill="' + color + '"/></svg>';
  return new File([svg], name, { type: "image/svg+xml" });
}

export default function StagedUpload() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const [proposed, setProposed] = useState<UploadFileItem[] | null>(null);
  const [manual, setManual] = useState(false);
  const [requests, setRequests] = useState(0);
  const uploader = useUploader({
    value: files, accept: "image/*", maxFiles: 1, autoUpload: !manual,
    onValueChange(next) {
      if (next.some(item => item.status === "ready" && !files.some(file => file.uid === item.uid))) setProposed(next);
      else setFiles(next);
    },
    customRequest({ onSuccess }) {
      setRequests(count => count + 1);
      onSuccess({ saved: true });
    },
  });
  const current = files[0];
  const proposal = proposed?.[0];

  return (
    <section aria-label="Upload files awaiting acceptance">
      <MpSpace direction="column" size={12}>
        <p style={{ margin: 0 }}>Uploads are simulated in the browser. The example counts requests.</p>
        <MpCheckbox checked={manual} onValueChange={next => setManual(next === true)}>
          Upload manually
        </MpCheckbox>
        <input ref={uploader.inputRef} type="file" accept="image/*" hidden onChange={uploader.handleInputChange} />
        <MpSpace wrap size={8}>
          <MpButton variant="outline" disabled={!!current || !!proposed} onClick={() => void uploader.chooseFile()}>Open the file picker</MpButton>
          <MpButton variant="outline" disabled={!!current || !!proposed} onClick={() => void uploader.addFiles([localMap("route-a.svg", "#2563eb")])}>Propose a sample file</MpButton>
          <MpButton variant="outline" disabled={!current || !!proposed} onClick={() => {
            if (current) void uploader.replace(current, localMap("route-b.svg", "#047857"));
          }}>Propose a replacement</MpButton>
          <MpButton status="primary" disabled={!proposed} onClick={() => {
            if (proposed) setFiles(proposed);
            setProposed(null);
          }}>Accept the proposal</MpButton>
          <MpButton variant="outline" disabled={!proposal} onClick={() => {
            if (proposal) void uploader.remove(proposal);
            setProposed(null);
          }}>Discard the proposal</MpButton>
          <MpButton status="primary" disabled={!manual || current?.status !== "ready"} onClick={() => void uploader.submit()}>Start upload</MpButton>
        </MpSpace>
        <p role="status" style={{ margin: 0 }}>Requests {requests} · Proposed {proposal?.name ?? "None"} · Accepted {current?.name ?? "None"} {current && statuses[current.status]}</p>
        {current?.url && <img src={current.url} alt="Accepted file preview" width={64} height={48} />}
      </MpSpace>
    </section>
  );
}
