import { useId, useRef, useState } from "react";
import type { TriggerInstance } from "@maple-design/ui-react/trigger";

const panelStyle = {
  padding: 12,
  color: "var(--mp-sys-color-content-primary)",
  background: "var(--mp-sys-color-surface-overlay)",
  border: "1px solid var(--mp-sys-color-border-default)",
  borderRadius: "var(--mp-sys-radius-sm)",
};

export default function TriggerControlled() {
  const trigger = useRef<TriggerInstance>(null);
  const [open, setOpen] = useState(false);
  const [allow, setAllow] = useState(false);
  const [offset, setOffset] = useState(8);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const panel = useId();

  function request(next: boolean) {
    if (next) {
      setOpen(true);
    } else if (allow) {
      setMessage("Close accepted");
      setOpen(false);
    } else {
      setMessage("Close declined");
    }
  }
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={allow} onValueChange={next => setAllow(next === true)}>
        Accept close requests
      </MpCheckbox>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Popup gap">
          <MpRadioGroup
            aria-label="Popup gap"
            variant="enclosed"
            size="sm"
            value={offset}
            options={[
              { label: "8px", value: 8 },
              { label: "24px", value: 24 },
            ]}
            onValueChange={next => setOffset(Number(next) || 8)}
          />
        </MpFormItem>
      </MpForm>
      <MpSpace wrap size={12} align="center">
        <MpTrigger ref={trigger} open={open} onOpenChange={request} trigger="click"
          placement="bottom-start" popupOffset={offset} autoFitPosition={false} restoreFocus escToClose
          renderReference={({ open: shown, bindReference }) => (
            <MpButton {...bindReference({ "aria-expanded": shown, "aria-controls": shown ? panel : undefined })}>
              Open stock notes
            </MpButton>
          )}
          content={<div id={panel} role="group" aria-label="Stock notes" style={panelStyle}>
            <MpSpace direction="column" size={8}>
              <MpInput editMode="direct" aria-label="Note" placeholder="Note" value={note} onValueChange={next => setNote(next ?? "")} />
              <MpButton size="sm" variant="outline" onClick={() => trigger.current?.close()}>Close via instance</MpButton>
            </MpSpace>
          </div>} />
        <MpButton variant="outline">Outside record</MpButton>
        <output aria-live="polite">{message}</output>
      </MpSpace>
    </MpSpace>
  );
}
