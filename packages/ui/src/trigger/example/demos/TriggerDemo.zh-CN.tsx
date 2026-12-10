import { useId, useState } from "react";

const panelStyle = {
  maxWidth: 260,
  padding: "12px 16px",
  color: "var(--mp-sys-color-content-primary)",
  background: "var(--mp-sys-color-surface-overlay)",
  border: "1px solid var(--mp-sys-color-border-default)",
  borderRadius: "var(--mp-sys-radius-md)",
};

export default function DeliveryDetails() {
  const id = useId();
  const [atPointer, setAtPointer] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={atPointer} onValueChange={next => setAtPointer(next === true)}>
        右键点击时在指针处打开
      </MpCheckbox>
      <MpTrigger key={String(atPointer)} trigger={atPointer ? "contextMenu" : "click"} alignPoint={atPointer}
        placement="bottom-start" popupOffset={atPointer ? 0 : 10} showArrow={!atPointer}
        renderReference={({ open, bindReference }) => (
          <div>
            <MpButton {...bindReference({ "aria-expanded": open, "aria-controls": open ? id : undefined })}>
              配送详情
            </MpButton>
          </div>
        )}
        content={<div id={id} role="group" aria-label="配送信息" style={panelStyle}>
          预计两个工作日送达。
        </div>} />
    </MpSpace>
  );
}
