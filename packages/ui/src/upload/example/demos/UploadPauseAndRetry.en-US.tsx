import { Activity, useRef, useState } from "react";
import type { UploadCustomRequest, UploadFileItem, UploadInstance, UploadStatus } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

const shipment: UploadFileItem = {
  uid: "dispatch", name: "dispatch.txt", status: "ready", percent: 0,
};

const labels: Partial<Record<UploadStatus, string>> = {
  ready: "Ready", uploading: "Uploading", canceled: "Cancelled",
  error: "Upload failed", success: "Uploaded",
};

export default function UploadPauseAndRetry() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><Content /></MpLocaleProvider>;
}

function Content() {
  const [visible, setVisible] = useState(true);
  const [requests, setRequests] = useState(0);
  const [aborts, setAborts] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const [saved, setSaved] = useState(0);
  const uploader = useRef<UploadInstance>(null);
  const current = useRef<Parameters<UploadCustomRequest>[0] | null>(null);
  const old = useRef<Parameters<UploadCustomRequest>[0] | null>(null);

  const request: UploadCustomRequest = options => {
    current.current = options;
    setRequests(count => count + 1);
    setWaiting(true);
    return {
      abort() {
        old.current = options;
        current.current = null;
        setAborts(count => count + 1);
        setWaiting(false);
      },
    };
  };

  function finish(success: boolean) {
    const pending = current.current;
    if (!pending) return;
    current.current = null;
    setWaiting(false);
    if (success) pending.onSuccess({ saved: true });
    else pending.onError(new Error("Simulated upload failure"));
  }

  return (
    <section aria-label="Pause and retry upload">
      <MpSpace direction="column" size={12}>
        <p style={{ margin: 0 }}>This example uses Activity from React 19.2. Upload requests are simulated in the browser.</p>
        <MpSpace wrap size={8}>
          <MpButton variant="outline" onClick={() => setVisible(show => !show)}>
            {visible ? "Hide upload area" : "Show upload area"}
          </MpButton>
          <MpButton variant="outline" disabled={!aborts} onClick={() => old.current?.onSuccess({ stale: true })}>
            Simulate a stale success
          </MpButton>
          <MpButton status="danger" variant="outline" disabled={!waiting} onClick={() => finish(false)}>
            Simulate failure
          </MpButton>
          <MpButton status="primary" disabled={!waiting} onClick={() => finish(true)}>
            Simulate completion
          </MpButton>
        </MpSpace>
        <p role="status" style={{ margin: 0 }}>Requests {requests} · Cancellations {aborts} · Successes {saved}</p>
        <Activity mode={visible ? "visible" : "hidden"}>
          <MpSpace direction="column" size={8}>
            <MpButton size="sm" onClick={() => void uploader.current?.submit()}>Start upload</MpButton>
            <MpUpload aria-label="Attachment queue" ref={uploader} autoUpload={false} defaultValue={[shipment]} customRequest={request}
              onSuccess={() => setSaved(count => count + 1)}
              renderItem={({ file, retry }) => (
                <MpSpace align="center" size={8}>
                  <span>{file.name} · <span role="status">{labels[file.status] ?? file.status}</span></span>
                  {(file.status === "canceled" || file.status === "error") &&
                    <MpButton size="xs" variant="outline" onClick={() => void retry()}>Retry upload</MpButton>}
                </MpSpace>
              )} />
          </MpSpace>
        </Activity>
      </MpSpace>
    </section>
  );
}
