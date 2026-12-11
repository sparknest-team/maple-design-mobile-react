import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { enUS } from "@maple-design/ui-react/locale";

export default function PortalTriggerHelp() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><InvoiceUpload /></MpLocaleProvider>;
}

function InvoiceUpload() {
  const helpId = useId();
  const [helpPanel, setHelpPanel] = useState<HTMLElement | null>(null);
  const [requests, setRequests] = useState(0);

  return (
    <MpSpace direction="column" size={12}>
      <MpUpload aria-label="Invoice upload" aria-describedby={helpId} accept=".pdf" autoUpload={false}
        requestChoose={chooseFile => {
          setRequests(count => count + 1);
          return chooseFile();
        }}
        renderTrigger={({ chooseFile, disabled }) => <>
          <span>Choose invoice</span>
          {helpPanel && createPortal(<>
            <p id={helpId}>Invoice attachments must be PDF files.</p>
            <MpButton size="sm" variant="outline" disabled={disabled} onClick={chooseFile}>Choose an attachment from help</MpButton>
          </>, helpPanel)}
        </>} />
      <aside ref={setHelpPanel} />
      <p style={{ margin: 0 }}><output aria-label="Trigger requests">Trigger requests: {requests}</output></p>
    </MpSpace>
  );
}
