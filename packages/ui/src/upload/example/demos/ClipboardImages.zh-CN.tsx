import { useState, type ClipboardEvent } from "react";
import { useUploader, type UploadRejectedReason } from "@maple-design/ui-react/upload";

const labels: Partial<Record<UploadRejectedReason, string>> = {
  "max-files": "最多接收 3 张图片", "max-file-size": "单张图片不得超过 1 MiB", accept: "仅支持图片文件",
};

export default function ClipboardImages() {
  const [error, setError] = useState("");
  const uploader = useUploader({
    accept: "image/*", maxFiles: 3, maxFileSize: 1024 * 1024, autoUpload: false,
    onRejected: files => setError(files.map(({ reason }) => labels[reason] ?? "未能读取文件").join(" · ")),
  });

  function add(files: File[]) {
    setError("");
    void uploader.addFiles(files);
  }

  function paste(event: ClipboardEvent<HTMLTextAreaElement>) {
    const files = Array.from(event.clipboardData.files);
    if (!files.length) return;
    event.preventDefault();
    add(files);
  }

  return (
    <section aria-label="剪贴板图片">
      <MpSpace direction="column" size={12}>
        <MpTextarea editMode="direct" aria-label="粘贴图片或文本" placeholder="在这里粘贴图片或文本" onPaste={paste} />
        <MpSpace wrap size={8}>
          <MpButton onClick={() => {
            const image = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><rect width="24" height="24" fill="#2563eb"/></svg>';
            add([new File([image], "local-example.svg", { type: "image/svg+xml" })]);
          }}>加入示例图片</MpButton>
          <MpButton variant="outline" onClick={() => { uploader.reset(); setError(""); }}>清空附件</MpButton>
        </MpSpace>
        <p role="status" style={{ margin: 0 }}>已接收文件数 {uploader.fileList.length} · {error}</p>
        <ul style={{ margin: 0 }}>{uploader.fileList.map(file => <li key={file.uid}>{file.name}</li>)}</ul>
      </MpSpace>
    </section>
  );
}
