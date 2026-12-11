import { useState } from "react";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

export default function ExpenseAttachments() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const [reading, setReading] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={reading} onValueChange={next => setReading(next === true)}>
        查看附件清单
      </MpCheckbox>
      <MpUpload aria-label="报销附件" value={files} onChange={setFiles} accept=".pdf,image/*"
        readPretty={reading} emptyText="暂无附件" multiple maxFiles={3} autoUpload={false} listType="picture" initialTriggerInteractive
        renderRemoveButton={({ file, remove }) => (
          <MpButton size="xs" variant="text" status="danger" onClick={remove}>移除 {file.name}</MpButton>
        )}
        renderTrigger={({ chooseFile, disabled }) => (
          <MpButton variant="outline" disabled={disabled} onClick={chooseFile}>
            选择报销附件
          </MpButton>
        )} />
      <output>已选附件数: {files.length} / 3</output>
    </MpSpace>
  );
}
