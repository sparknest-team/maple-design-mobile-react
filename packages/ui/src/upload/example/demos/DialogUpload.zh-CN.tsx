import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

export default function DialogUpload() {
  const [open, setOpen] = useState(false);
  const [attachments, setAttachments] = useState<UploadFileItem[]>([{
    uid: "sample", name: "landscape.svg", type: "image/svg+xml", status: "success", percent: 100,
    url: "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="skyblue"/><path d="M0 80L42 22L100 80Z" fill="seagreen"/></svg>'),
  }]);
  return (
    <MpSpace direction="column" size={12}>
      <MpButton aria-expanded={open} onClick={() => setOpen(true)}>打开附件对话框</MpButton>
      <p aria-live="polite" style={{ margin: 0 }}>已选图片：{attachments.length}</p>
      <MpDialog title="图片附件" open={open} onOpenChange={setOpen} width="min(640px, calc(100vw - 32px))" cancelButton={false} confirmButtonText="完成">
        <MpUpload aria-label="图片附件" value={attachments} onChange={setAttachments}
          accept="image/*" resolveType="data-url" draggable multiple autoUpload={false} listType="picture"
          renderTrigger={({ dragOver }) => (
            <span style={{ display: "grid", justifyItems: "center", gap: 12, padding: "28px 12px", textAlign: "center" }}>
              <MIconUpload aria-hidden="true" style={{ fontSize: 36 }} />
              <strong>{dragOver ? "松开以添加图片" : "点击或拖动图片到此处"}</strong>
              <span>仅在本地读取；点击缩略图可预览。</span>
            </span>
          )} />
      </MpDialog>
    </MpSpace>
  );
}
