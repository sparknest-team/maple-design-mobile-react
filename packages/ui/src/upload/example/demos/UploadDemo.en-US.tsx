import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

export default function ExpenseAttachments() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><Content /></MpLocaleProvider>;
}

function Content() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const [reading, setReading] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={reading} onValueChange={next => setReading(next === true)}>
        Review attachments
      </MpCheckbox>
      <MpUpload aria-label="Expense attachments" value={files} onChange={setFiles} accept=".pdf,image/*"
        readPretty={reading} emptyText="No attachments" multiple maxFiles={3} autoUpload={false} listType="picture" initialTriggerInteractive
        renderRemoveButton={({ file, remove }) => (
          <MpButton size="xs" variant="text" status="danger" onClick={remove}>Remove {file.name}</MpButton>
        )}
        renderTrigger={({ chooseFile, disabled }) => (
          <MpButton variant="outline" disabled={disabled} onClick={chooseFile}>
            Choose expense attachments
          </MpButton>
        )} />
      <output>Selected attachments: {files.length} / 3</output>
    </MpSpace>
  );
}
