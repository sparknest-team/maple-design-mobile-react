import { useId, useState } from "react";
import type { TriggerPlacement } from "@maple-design/ui-react/trigger";

const panelStyle = {
  padding: "10px 12px",
  color: "var(--mp-sys-color-content-primary)",
  background: "var(--mp-sys-color-surface-overlay)",
  border: "1px solid var(--mp-sys-color-border-default)",
  borderRadius: "var(--mp-sys-radius-sm)",
};

export default function TriggerPlacementDemo() {
  const [placement, setPlacement] = useState<TriggerPlacement>("bottom-start");
  const [rtl, setRtl] = useState(false);
  const [arrow, setArrow] = useState(true);
  const id = useId();
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Popup placement">
          <MpRadioGroup
            aria-label="Popup placement"
            variant="enclosed"
            size="sm"
            value={placement}
            options={[
              { label: "Bottom start", value: "bottom-start" },
              { label: "Top end", value: "top-end" },
              { label: "Right", value: "right" },
            ]}
            onValueChange={next => {
              if (next === "bottom-start" || next === "top-end" || next === "right") setPlacement(next);
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpSpace wrap size={12}>
        <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>
          Right to left
        </MpCheckbox>
        <MpCheckbox checked={arrow} onValueChange={next => setArrow(next === true)}>
          Show arrow
        </MpCheckbox>
      </MpSpace>
      <div dir={rtl ? "rtl" : "ltr"} style={{ minHeight: 122, display: "grid", placeItems: "center" }}>
        <MpTrigger trigger="click" placement={placement} autoFitPosition={false} showArrow={arrow} popupOffset={10}
          renderReference={({ open, bindReference }) => (
            <MpButton variant="outline" {...bindReference({ "aria-expanded": open, "aria-controls": open ? id : undefined })}>
              View warehouse position
            </MpButton>
          )}
          content={<div id={id} role="group" aria-label="Warehouse location" style={panelStyle}>
            Warehouse west gate
          </div>} />
      </div>
    </MpSpace>
  );
}
