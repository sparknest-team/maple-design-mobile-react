import { useState } from "react";
import type { UploadRejectedFile } from "@maple-design/ui-react/upload";

export default function InvoiceIntake() {
  const [unavailable, setUnavailable] = useState(false);
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [rejected, setRejected] = useState<UploadRejectedFile[]>([]);

  return (
    <MpSpace direction="column" size={12}>
      <h2 style={{ margin: 0 }}>报销附件</h2>
      <p style={{ margin: 0 }}>选择或拖入 PDF 发票。</p>
      <MpCheckbox checked={unavailable} onValueChange={next => setUnavailable(next === true)}>
        模拟审批服务不可用
      </MpCheckbox>
      <MpUpload
        aria-label="PDF 发票"
        accept=".pdf"
        multiple
        draggable
        autoUpload={false}
        resolveType="file"
        beforeAdd={async files => {
          setReviewed(files.map(file => file.name));
          setRejected([]);
          if (unavailable) throw new Error("审批暂不可用");
          return files;
        }}
        onRejected={setRejected}
      />
      <p style={{ margin: 0 }}>审批收到的文件 <output>{reviewed.join(", ") || "无"}</output></p>
      <p style={{ margin: 0 }}>已拒绝文件 <output>{rejected.map(({ file, reason }) =>
        file.name + " (" + (reason === "accept" ? "需要 PDF 文件" : "审批暂不可用") + ")",
      ).join(", ") || "无"}</output></p>
    </MpSpace>
  );
}
