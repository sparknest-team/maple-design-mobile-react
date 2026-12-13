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
      setMessage("已同意关闭");
      setOpen(false);
    } else {
      setMessage("已拒绝关闭");
    }
  }
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={allow} onValueChange={next => setAllow(next === true)}>
        允许关闭
      </MpCheckbox>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="锚点间距">
          <MpRadioGroup
            aria-label="锚点间距"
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
              打开库存说明
            </MpButton>
          )}
          content={<div id={panel} role="group" aria-label="库存说明" style={panelStyle}>
            <MpSpace direction="column" size={8}>
              <MpInput editMode="direct" aria-label="备注" placeholder="备注" value={note} onValueChange={next => setNote(next ?? "")} />
              <MpButton size="sm" variant="outline" onClick={() => trigger.current?.close()}>调用关闭方法</MpButton>
            </MpSpace>
          </div>} />
        <MpButton variant="outline">查看外部记录</MpButton>
        <output aria-live="polite">{message}</output>
      </MpSpace>
    </MpSpace>
  );
}
