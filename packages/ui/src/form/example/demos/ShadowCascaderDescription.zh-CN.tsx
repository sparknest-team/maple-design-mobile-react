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
    <label>编辑方式{" "}
      <select value={popup ? "popup" : "direct"} onChange={event => {
        setOpen(false);
        setPopup(event.currentTarget.value === "popup");
      }}>
        <option value="direct">直接编辑</option>
        <option value="popup">弹层编辑</option>
      </select>
    </label>
    <button type="button" onClick={() => setOpen(true)}>打开区域选择</button>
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
