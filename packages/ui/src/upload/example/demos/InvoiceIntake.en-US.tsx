import { useState } from "react";
import type { UploadRejectedFile } from "@maple-design/ui-react/upload";
import { enUS } from "@maple-design/ui-react/locale";

export default function InvoiceIntake() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><Content /></MpLocaleProvider>;
}

function Content() {
  const [unavailable, setUnavailable] = useState(false);
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [rejected, setRejected] = useState<UploadRejectedFile[]>([]);

  return (
    <MpSpace direction="column" size={12}>
      <h2 style={{ margin: 0 }}>Expense attachments</h2>
      <p style={{ margin: 0 }}>Choose or drop PDF invoices.</p>
      <MpCheckbox checked={unavailable} onValueChange={next => setUnavailable(next === true)}>
        Simulate unavailable approval
      </MpCheckbox>
      <MpUpload
        aria-label="PDF invoices"
        accept=".pdf"
        multiple
        draggable
        autoUpload={false}
        resolveType="file"
        beforeAdd={async files => {
          setReviewed(files.map(file => file.name));
          setRejected([]);
          if (unavailable) throw new Error("Approval unavailable");
          return files;
        }}
        onRejected={setRejected}
      />
      <p style={{ margin: 0 }}>Files sent for approval <output>{reviewed.join(", ") || "None"}</output></p>
      <p style={{ margin: 0 }}>Rejected files <output>{rejected.map(({ file, reason }) =>
        file.name + " (" + (reason === "accept" ? "PDF required" : "Approval unavailable") + ")",
      ).join(", ") || "None"}</output></p>
    </MpSpace>
  );
}
