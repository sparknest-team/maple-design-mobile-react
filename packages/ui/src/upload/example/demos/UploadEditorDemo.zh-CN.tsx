import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

const budget: UploadFileItem = {
  uid: "budget", name: "预算.pdf", status: "success", percent: 100,
};

export default function ExpenseDocumentEditor() {
  const [files, setFiles] = useState<UploadFileItem[]>([budget]);
  return <section>
    <MpUpload aria-label="报销材料" editMode="popup" value={files} onChange={setFiles}
      autoUpload={false} multiple clearable />
    <output>已保存附件 · {files.length}</output>
  </section>;
}
