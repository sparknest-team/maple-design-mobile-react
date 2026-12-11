import { useState } from "react";
import type { UploadRejectedFile, UploadRejectedReason } from "@maple-design/ui-react/upload";

export default function Validation() {
  const [rejected, setRejected] = useState<UploadRejectedFile[]>([]);
  const reasons: Record<UploadRejectedReason, string> = {
    accept: "只允许图片", "before-add": "文件被拒绝", "before-read": "不允许读取",
    "max-file-size": "每张图片最多 2 MiB", "max-total-size": "文件总大小超限", "max-files": "最多三张图片", "read-error": "读取失败",
  };
  return (
    <section>
      <MpUpload aria-label="图片附件" accept="image/*" multiple draggable maxFiles={3} maxFileSize={2 * 1024 * 1024}
        listType="picture" autoUpload={false} onRejected={setRejected} />
      <output aria-live="polite">{rejected.map(({ file, reason }) => file.name + ": " + reasons[reason]).join(" · ")}</output>
    </section>
  );
}
