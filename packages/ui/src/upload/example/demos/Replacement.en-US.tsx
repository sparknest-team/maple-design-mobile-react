import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

const sampleItems: UploadFileItem[] = [
  { uid: "example", name: "Expense list.txt", status: "success", percent: 100 },
];

export default function Replacement() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><UploaderExample /></MpLocaleProvider>;
}

function UploaderExample() {
  const [files, setFiles] = useState(sampleItems);
  const [replacement, setReplacement] = useState("");
  return (
    <section>
      <MpUpload aria-label="Expense attachments" value={files} onChange={setFiles} maxFiles={1} reupload
        autoUpload={false} resolveType="file" accept=".txt,image/*"
        onReplace={(next, previous) => setReplacement(previous.name + " → " + next.name)} />
      <output aria-live="polite">{replacement}</output>
    </section>
  );
}
