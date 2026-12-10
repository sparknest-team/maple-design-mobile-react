import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function MenuWithSplitAction() {
  const [last, setLast] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpSplitButton onClick={() => setLast("Download CSV")} triggerButtonProps={{ "aria-label": "Other download formats" }}
          content={<>
            <MpMenu.Option value="pdf" label="Download PDF" />
            <MpMenu.Option value="tsv" label="Download TSV" />
          </>} onSelect={(_, option) => setLast(String(option.label))}>
          Download CSV
        </MpSplitButton>
        <output aria-live="polite">{last}</output>
      </div>
    </MpLocaleProvider>
  );
}
