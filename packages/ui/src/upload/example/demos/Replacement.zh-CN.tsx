import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "报销清单.txt", status: "success", percent: 100 },
];

export default function Replacement() {
  const [files, setFiles] = useState(sampleItems);
  const [replacement, setReplacement] = useState("");
  return (
    <section>
      <MpUpload aria-label="报销附件" value={files} onChange={setFiles} maxFiles={1} reupload
        autoUpload={false} resolveType="file" accept=".txt,image/*"
        onReplace={(next, previous) => setReplacement(previous.name + " → " + next.name)} />
      <output aria-live="polite">{replacement}</output>
    </section>
  );
}
