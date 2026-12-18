import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import type { PopupBeforeClose } from "@maple-design/ui-react/popup";
import { safeAreaEdges, type SafeAreaInsets } from "@maple-design/ui-react/safe-area";
import { enUS } from "@maple-design/ui-react/locale";

type Insets = Required<SafeAreaInsets>;
type Viewport = { width: number; small: number; large: number; insets: Insets };

const viewports: Record<string, Viewport> = {
  portrait: { width: 390, small: 720, large: 720, insets: { top: 24, right: 0, bottom: 34, left: 0 } },
  landscape: { width: 844, small: 390, large: 390, insets: { top: 0, right: 44, bottom: 21, left: 44 } },
  outerPortrait: { width: 382, small: 580, large: 618, insets: { top: 0, right: 72, bottom: 34, left: 12 } },
  outerLandscape: { width: 594, small: 368, large: 406, insets: { top: 0, right: 12, bottom: 21, left: 72 } },
  innerPortrait: { width: 669, small: 867, large: 902, insets: { top: 0, right: 72, bottom: 20, left: 12 } },
  innerLandscape: { width: 951, small: 585, large: 620, insets: { top: 0, right: 72, bottom: 20, left: 12 } },
  splitLeft: { width: 385, small: 571, large: 609, insets: { top: 0, right: 72, bottom: 20, left: 0 } },
  splitRight: { width: 385, small: 571, large: 609, insets: { top: 0, right: 0, bottom: 20, left: 72 } },
};
const presetOptions = [
  { value: "portrait", label: "Portrait notch" },
  { value: "landscape", label: "Landscape notch" },
  { value: "outerPortrait", label: "Duo outer portrait" },
  { value: "outerLandscape", label: "Duo outer landscape" },
  { value: "innerPortrait", label: "Duo inner portrait" },
  { value: "innerLandscape", label: "Duo inner landscape" },
  { value: "splitLeft", label: "Duo left split window" },
  { value: "splitRight", label: "Duo right split window" },
];
const zero = { top: 0, right: 0, bottom: 0, left: 0 };
const defaults = { contact: "", phone: "", city: "shanghai", appointment: "2026-11-01", range: ["2026-11-01", "2026-11-03"] };

export default function SafeAreaApplication() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><ApplicationPreview /></MpLocaleProvider>;
}

function ApplicationPreview() {
  const [preset, setPreset] = useState("portrait");
  const [insets, setInsets] = useState(viewports.portrait.insets);
  const [large, setLarge] = useState(false);
  const [nativeSize, setNativeSize] = useState(false);
  const [available, setAvailable] = useState(390);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [model, setModel] = useState<Record<string, unknown>>(defaults);
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const [mode, setMode] = useState<"direct" | "popup">("direct");
  const [state, setState] = useState("editable");
  const [guard, setGuard] = useState("allow");
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("");
  const [measurements, setMeasurements] = useState("");
  const [panel, setPanel] = useState("");
  const viewport = viewports[preset];
  const height = large ? viewport.large : viewport.small;
  const scale = nativeSize ? 1 : Math.min(1, available / viewport.width);
  const viewportRoot = useRef<HTMLDivElement>(null);
  const form = useRef<FormInstance>(null);
  const shell = useRef<HTMLElement>(null);
  const footer = useRef<HTMLElement>(null);
  const nested = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = viewportRoot.current;
    const view = container?.ownerDocument.defaultView;
    if (!container || !view) return;
    const read = () => setAvailable(container.clientWidth || 390);
    const observer = typeof view.ResizeObserver === "function" ? new view.ResizeObserver(read) : undefined;
    observer?.observe(container);
    view.addEventListener("resize", read);
    read();
    return () => {
      observer?.disconnect();
      view.removeEventListener("resize", read);
    };
  }, []);

  useEffect(() => {
    const view = host?.ownerDocument.defaultView;
    if (!host || !view) return;
    const read = () => {
      if (!shell.current || !footer.current || !nested.current) return;
      const area = view.getComputedStyle(shell.current);
      const bottom = view.getComputedStyle(footer.current).paddingBottom;
      const inner = view.getComputedStyle(nested.current).paddingBottom;
      setMeasurements(`Top ${area.paddingTop} · Right ${area.paddingRight} · Left ${area.paddingLeft} · Footer ${bottom} · Nested ${inner}`);
      const visible = Array.from(host.querySelectorAll<HTMLElement>(".mp-field-presentation__panel, .mp-popup__content"))
        .find(element => element.getBoundingClientRect().height > 0);
      if (visible) {
        const style = view.getComputedStyle(visible);
        setPanel(`Left ${style.paddingLeft} · Right ${style.paddingRight} · Bottom ${style.paddingBottom}`);
      } else {
        setPanel("");
      }
    };
    const observer = new view.MutationObserver(read);
    observer.observe(host, { attributes: true, childList: true, subtree: true });
    read();
    return () => observer.disconnect();
  }, [host, insets, scale, height]);

  const update = (field: string, value: unknown) => setModel(current => ({ ...current, [field]: value }));

  const checkClose: PopupBeforeClose = async (_payload, _done, { signal }) => {
    await new Promise<void>(resolve => {
      const finish = () => {
        clearTimeout(timer);
        signal.removeEventListener("abort", finish);
        resolve();
      };
      const timer = setTimeout(finish, 400);
      signal.addEventListener("abort", finish, { once: true });
    });
    return !signal.aborted && guard === "allow";
  };

  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Viewport preset">
          <MpSelect
            editMode="direct"
            aria-label="Viewport preset"
            value={preset}
            options={presetOptions}
            onValueChange={next => {
              if (typeof next === "string" && next in viewports) {
                setPreset(next);
                setInsets(viewports[next].insets);
              }
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpSpace wrap size={12}>
        <MpCheckbox checked={large} onValueChange={next => setLarge(next === true)}>Use large viewport height</MpCheckbox>
        <MpCheckbox checked={nativeSize} onValueChange={next => setNativeSize(next === true)}>Show actual size</MpCheckbox>
      </MpSpace>
      <MpSpace wrap size={8} align="flex-end">
        {safeAreaEdges.map(edge => {
          const label = { top: "Top", right: "Right", bottom: "Bottom", left: "Left" }[edge];
          return (
            <MpFormItem key={edge} layout="vertical" size="sm" label={label}>
              <MpInputNumber
                editMode="direct"
                aria-label={label}
                min={0}
                max={120}
                value={insets[edge]}
                onValueChange={next => setInsets(current => ({ ...current, [edge]: Math.max(0, Math.min(120, Number(next) || 0)) }))}
              />
            </MpFormItem>
          );
        })}
        <MpButton size="sm" variant="outline" onClick={() => setInsets(current => ({ ...current, left: current.right, right: current.left }))}>
          Swap side insets
        </MpButton>
        <MpButton size="sm" variant="outline" onClick={() => setInsets(zero)}>Zero all insets</MpButton>
      </MpSpace>
      <output aria-label="Viewport dimensions">{viewport.width} × {height} px</output>
      <p role="status" aria-label="Safe area measurements" style={{ margin: 0 }}>{measurements}</p>
      <p role="status" aria-label="Popup padding" style={{ margin: 0 }}>{panel}</p>
      <MpCollapse>
        <MpCollapseItem title="More form options" name="more">
          <MpSpace direction="column" size={12}>
            <MpForm layout="vertical" size="sm">
              <MpFormItem label="Field editing mode">
                <MpRadioGroup
                  aria-label="Field editing mode"
                  variant="enclosed"
                  size="sm"
                  value={mode}
                  options={[{ label: "Direct", value: "direct" }, { label: "Popup", value: "popup" }]}
                  onValueChange={next => setMode(next === "popup" ? "popup" : "direct")}
                />
              </MpFormItem>
              <MpFormItem label="Form state">
                <MpRadioGroup
                  aria-label="Form state"
                  variant="enclosed"
                  size="sm"
                  value={state}
                  options={[
                    { label: "Editable", value: "editable" },
                    { label: "Disabled", value: "disabled" },
                    { label: "Read-only", value: "readonly" },
                    { label: "Reading", value: "reading" },
                  ]}
                  onValueChange={next => setState(String(next ?? "editable"))}
                />
              </MpFormItem>
              <MpFormItem label="Close policy">
                <MpRadioGroup
                  aria-label="Close policy"
                  variant="enclosed"
                  size="sm"
                  value={guard}
                  options={[{ label: "Allow closing", value: "allow" }, { label: "Keep draft", value: "keep" }]}
                  onValueChange={next => setGuard(String(next ?? "allow"))}
                />
              </MpFormItem>
            </MpForm>
            <MpButton size="sm" variant="outline" onClick={() => setOpen(true)}>Open close-check popup</MpButton>
          </MpSpace>
        </MpCollapseItem>
      </MpCollapse>
      <div ref={viewportRoot} style={{ overflowX: "auto" }}>
        <div style={{ width: viewport.width * scale, height: height * scale, overflow: "hidden" }}>
          <MpSafeArea edges={[]} ref={setHost} insets={insets} style={{
            width: viewport.width, height, position: "relative", transform: `scale(${scale})`, transformOrigin: "top left",
            background: "Canvas", color: "CanvasText", border: "1px solid currentColor", overflow: "hidden",
            "--mp-field-presentation-viewport-max-height": `${height - insets.top}px`,
          } as CSSProperties}>
            <MpSafeArea ref={shell} edges={["top", "left", "right"]} style={{ height: "100%" }}>
              <MpForm ref={form} model={model} onModelChange={setModel} layout="vertical" editMode={mode}
                disabled={state === "disabled"} readOnly={state === "readonly"} readPretty={state === "reading"}
                onSubmitSuccess={() => setResult("Appointment saved")} style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <section style={{ overflowY: "auto", flex: 1, padding: 12 }} aria-label="Book an appointment">
                  <h3>Book an appointment</h3>
                  <MpForm.Item field="contact" label="Contact" required rules={value => Boolean(String(value ?? "").trim()) || "Enter a contact name."}>
                    <MpInput value={String(model.contact ?? "")} onValueChange={value => update("contact", value)} popupContainer={host ?? false} />
                  </MpForm.Item>
                  <MpForm.Item field="phone" label="Phone number">
                    <MpInput value={String(model.phone ?? "")} onValueChange={value => update("phone", value)} type="tel" popupContainer={host ?? false} />
                  </MpForm.Item>
                  <MpForm.Item field="city" label="Appointment city">
                    <MpSelect value={String(model.city ?? "")} onValueChange={value => update("city", value)} popupContainer={host ?? false}
                      options={[{ label: "Shanghai", value: "shanghai" }, { label: "Beijing", value: "beijing" }]} />
                  </MpForm.Item>
                  <MpForm.Item field="appointment" label="Appointment date">
                    <MpDate value={String(model.appointment ?? "")} onValueChange={value => update("appointment", value)} popupContainer={host ?? false} />
                  </MpForm.Item>
                  <MpForm.Item field="range" label="Visit range">
                    <MpDateRange value={(model.range ?? []) as string[]} onValueChange={value => update("range", value)} placeholder={["Start", "End"]} popupContainer={host ?? false} />
                  </MpForm.Item>
                  <MpForm.Item label="Attachments">
                    <MpUpload value={files} onChange={setFiles} autoUpload={false} maxFiles={3}
                      aria-label="Attachments" renderTrigger={({ chooseFile, disabled }) =>
                        <MpButton size="sm" variant="outline" disabled={disabled} onClick={chooseFile}>Choose attachments</MpButton>} />
                  </MpForm.Item>
                  <output>{result}</output>
                </section>
                <MpSafeArea tag="footer" ref={footer} edges={["bottom"]}>
                  <MpSafeArea ref={nested} edges={["bottom"]}>
                    <div style={{ padding: 12, display: "flex", gap: 8 }}>
                      <MpButton htmlType="submit" status="primary">Submit appointment</MpButton>
                      <MpButton variant="outline" onClick={() => { form.current?.resetFields(); setModel(defaults); setFiles([]); setResult(""); }}>Reset form</MpButton>
                    </div>
                  </MpSafeArea>
                </MpSafeArea>
              </MpForm>
            </MpSafeArea>
            {host && <MpPopup open={open} popupContainer={host} placement="bottom" beforeClose={checkClose} onOpenChange={setOpen}
              aria-label="Close-check draft" safeAreaInsetBottom safeAreaInsetLeft safeAreaInsetRight lockScroll={false}>
              {({ close, pending }) => <MpSpace direction="column" size={8} style={{ padding: 8 }}>
                <MpInput editMode="direct" defaultValue="Draft retained until closing is allowed" aria-label="Close-check draft" />
                <MpCheckbox checked={guard === "allow"} onValueChange={next => setGuard(next === true ? "allow" : "keep")}>
                  Permit closing
                </MpCheckbox>
                <MpButton size="sm" onClick={() => void close()} disabled={pending}>Request close</MpButton>
              </MpSpace>}
            </MpPopup>}
          </MpSafeArea>
        </div>
      </div>
    </MpSpace>
  );
}
