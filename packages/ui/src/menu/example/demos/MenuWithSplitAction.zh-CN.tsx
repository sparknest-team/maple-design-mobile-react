import { useState } from "react";

export default function MenuWithSplitAction() {
  const [last, setLast] = useState("");
  return (
    <div>
      <MpSplitButton onClick={() => setLast("下载 CSV")} triggerButtonProps={{ "aria-label": "其他下载格式" }}
        content={<>
          <MpMenu.Option value="pdf" label="下载 PDF" />
          <MpMenu.Option value="tsv" label="下载 TSV" />
        </>} onSelect={(_, option) => setLast(String(option.label))}>
        下载 CSV
      </MpSplitButton>
      <output aria-live="polite">{last}</output>
    </div>
  );
}
