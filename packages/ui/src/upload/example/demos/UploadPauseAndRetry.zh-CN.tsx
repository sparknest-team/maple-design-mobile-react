import { Activity, useRef, useState } from "react";
import type { UploadCustomRequest, UploadFileItem, UploadInstance, UploadStatus } from "@maple-design/ui-react/upload";

const shipment: UploadFileItem = {
  uid: "dispatch", name: "dispatch.txt", status: "ready", percent: 0,
};

const labels: Partial<Record<UploadStatus, string>> = {
  ready: "待上传", uploading: "上传中", canceled: "已取消",
  error: "上传失败", success: "上传成功",
};

export default function UploadPauseAndRetry() {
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
    else pending.onError(new Error("模拟上传失败"));
  }

  return (
    <section aria-label="暂停与重试上传">
      <MpSpace direction="column" size={12}>
        <p style={{ margin: 0 }}>本示例使用 React 19.2 的 Activity，上传请求由浏览器模拟。</p>
        <MpSpace wrap size={8}>
          <MpButton variant="outline" onClick={() => setVisible(show => !show)}>
            {visible ? "隐藏上传区" : "恢复上传区"}
          </MpButton>
          <MpButton variant="outline" disabled={!aborts} onClick={() => old.current?.onSuccess({ stale: true })}>
            模拟旧请求成功
          </MpButton>
          <MpButton status="danger" variant="outline" disabled={!waiting} onClick={() => finish(false)}>
            模拟失败
          </MpButton>
          <MpButton status="primary" disabled={!waiting} onClick={() => finish(true)}>
            模拟完成
          </MpButton>
        </MpSpace>
        <p role="status" style={{ margin: 0 }}>请求数 {requests} · 取消数 {aborts} · 成功数 {saved}</p>
        <Activity mode={visible ? "visible" : "hidden"}>
          <MpSpace direction="column" size={8}>
            <MpButton size="sm" onClick={() => void uploader.current?.submit()}>开始上传</MpButton>
            <MpUpload aria-label="待上传附件" ref={uploader} autoUpload={false} defaultValue={[shipment]} customRequest={request}
              onSuccess={() => setSaved(count => count + 1)}
              renderItem={({ file, retry }) => (
                <MpSpace align="center" size={8}>
                  <span>{file.name} · <span role="status">{labels[file.status] ?? file.status}</span></span>
                  {(file.status === "canceled" || file.status === "error") &&
                    <MpButton size="xs" variant="outline" onClick={() => void retry()}>重试上传</MpButton>}
                </MpSpace>
              )} />
          </MpSpace>
        </Activity>
      </MpSpace>
    </section>
  );
}
