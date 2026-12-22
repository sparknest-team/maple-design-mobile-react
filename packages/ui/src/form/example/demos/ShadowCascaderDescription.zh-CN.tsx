import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

const zones = [
  { value: "port", label: "港口" },
  { value: "hill", label: "山丘" },
];

export default function ShadowCascaderDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [popup, setPopup] = useState(false);
  const [open, setOpen] = useState(false);
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  return <section>
    <MpSpace wrap align="center">
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="编辑方式"
        value={popup ? "popup" : "direct"}
        options={[
          { label: "直接编辑", value: "direct" },
          { label: "弹层编辑", value: "popup" },
        ]}
        onValueChange={next => {
          setOpen(false);
          setPopup(next === "popup");
        }}
      />
      <MpButton size="sm" onClick={() => setOpen(true)}>打开区域选择</MpButton>
    </MpSpace>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <MpForm layout="vertical">
        <MpForm.Item label="配送区域" validateStatus="danger" help="请选择可配送的区域。">
          <MpCascader key={popup ? "popup" : "direct"} options={zones} multiple filterable
            editMode={popup ? "popup" : "direct"} open={open} onOpenChange={setOpen}
            popupContainer={shadow.ownerDocument.body} aria-label="配送区域" />
        </MpForm.Item>
      </MpForm>, shadow,
    )}
  </section>;
}
