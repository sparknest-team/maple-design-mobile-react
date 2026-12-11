import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

const budget: UploadFileItem = {
  uid: "budget", name: "Budget.pdf", status: "success", percent: 100,
};

export default function ExpenseDocumentEditor() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><Content /></MpLocaleProvider>;
}

function Content() {
  const [files, setFiles] = useState<UploadFileItem[]>([budget]);
  return <section>
    <MpUpload aria-label="Expense documents" editMode="popup" value={files} onChange={setFiles}
      autoUpload={false} multiple clearable />
    <output>Saved attachments · {files.length}</output>
  </section>;
}
