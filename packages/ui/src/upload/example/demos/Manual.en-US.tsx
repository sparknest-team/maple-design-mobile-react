import { useRef, useState } from "react";
import type { UploadFileItem, UploadInstance, UploadRequestOptions } from "@maple-design/ui-react/upload";

export default function Manual() {
  const uploader = useRef<UploadInstance>(null);
  const sequence = useRef(0);
  const attempted = useRef(new Set<UploadFileItem["uid"]>());
  const [failFirst, setFailFirst] = useState(false);
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const pending = files.some(file => ["ready", "canceled", "error"].includes(file.status ?? ""));
  const completed = files.filter(file => file.status === "success").length;

  function addSample() {
    const id = ++sequence.current;
    const file = new File(["Local upload example."], `example-${id}.txt`, { type: "text/plain" });
    setFiles(previous => [...previous, {
      uid: "sample-" + id, name: file.name, size: file.size, type: file.type,
      file, status: "ready", percent: 0,
    }]);
  }

  function request({ file, onProgress, onError, onSuccess }: UploadRequestOptions) {
    const reject = failFirst && !attempted.current.has(file.uid);
    attempted.current.add(file.uid);
    let percent = 0;
    const timer = window.setInterval(() => {
      percent += 10;
      onProgress(Object.assign(new ProgressEvent("progress"), { percent }));
      if (percent < 100) return;
      window.clearInterval(timer);
      if (reject) onError(new Error("Simulated upload failure. Retry to continue."));
      else onSuccess({ ok: true });
    }, 150);
    return { abort: () => window.clearInterval(timer) };
  }

  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={failFirst} onValueChange={next => setFailFirst(next === true)}>
        Fail the first attempt
      </MpCheckbox>
      <MpUpload ref={uploader} aria-label="Attachment queue" multiple value={files} onChange={setFiles}
        autoUpload={false} customRequest={request} />
      <MpSpace wrap size={8}>
        <MpButton onClick={addSample}>Add sample file</MpButton>
        <MpButton status="primary" disabled={!pending} onClick={() => void uploader.current?.submit()}>Start upload</MpButton>
        <MpButton variant="outline" disabled={!files.some(file => file.status === "uploading")}
          onClick={() => uploader.current?.abort()}>Cancel upload</MpButton>
      </MpSpace>
      <p role="status" style={{ margin: 0 }}>Completed {completed} / {files.length}</p>
    </MpSpace>
  );
}
