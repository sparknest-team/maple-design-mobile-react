import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

type Editor = "slider" | "note" | "code" | "upload" | "rating" | "alerts";
type Preset = "slider-help" | "slider-error" | "note" | "code" | "upload" | "rating" | "alerts";

const presetOptions: { label: string; value: Preset }[] = [
  { label: "Slider (help)", value: "slider-help" },
  { label: "Slider (error)", value: "slider-error" },
  { label: "Delivery note", value: "note" },
  { label: "Pickup code", value: "code" },
  { label: "Receipt upload", value: "upload" },
  { label: "Delivery rating", value: "rating" },
  { label: "Delivery alerts", value: "alerts" },
];

export default function ShadowEditorDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [preset, setPreset] = useState<Preset>("slider-help");
  const [editor, setEditor] = useState<Editor>();
  const [error, setError] = useState(false);
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  function openPreset(target: Preset) {
    if (target === "slider-help" || target === "slider-error") {
      setError(target === "slider-error");
      setEditor("slider");
      return;
    }
    setEditor(target);
  }

  function changeOpen(target: Editor, next: boolean) {
    setEditor(current => next ? target : current === target ? undefined : current);
  }

  return (
    <section>
      <MpSpace wrap align="center">
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Target editor"
          value={preset}
          options={presetOptions}
          onValueChange={next => {
            if (typeof next !== "string") return;
            const selected = next as Preset;
            setPreset(selected);
            setEditor(undefined);
            if (selected === "slider-help" || selected === "slider-error") {
              setError(selected === "slider-error");
            }
          }}
        />
        <MpButton size="sm" onClick={() => openPreset(preset)}>Open selected editor</MpButton>
      </MpSpace>
      <div ref={attachShadow} />
      {shadow && createPortal(
        <MpForm layout="vertical">
          <MpForm.Item
            label="Budget range"
            validateStatus={error ? "danger" : undefined}
            help={error ? "The maximum budget exceeds the approval limit." : "Choose the budget range for this quarter."}
          >
            <MpSlider
              range
              showInput
              showTooltip={false}
              ariaLabel={["Minimum budget", "Maximum budget"]}
              defaultValue={[20, 60]}
              editMode="popup"
              open={editor === "slider"}
              onOpenChange={next => changeOpen("slider", next)}
              popupContainer={shadow.ownerDocument.body}
            />
          </MpForm.Item>
          <MpForm.Item label="Delivery note" validateStatus="danger" help="Add a pickup contact to the delivery note.">
            <MpInput aria-label="Delivery note" defaultValue="Dock 4, after 10 a.m." editMode="popup"
              open={editor === "note"} onOpenChange={next => changeOpen("note", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
          <MpForm.Item label="Pickup code" validateStatus="danger" help="The code has expired. Request a new code.">
            <MpVerificationCode aria-label="Pickup code" length={4} editMode="popup"
              open={editor === "code"} onOpenChange={next => changeOpen("code", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
          <MpForm.Item label="Receipt upload" validateStatus="danger" help="Attach the receipt to submit this request.">
            <MpUpload aria-label="Receipt upload" autoUpload={false} editMode="popup"
              open={editor === "upload"} onOpenChange={next => changeOpen("upload", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
          <MpForm.Item label="Delivery rating" validateStatus="danger" help="Review the rating before submitting.">
            <MpRate aria-label="Delivery rating" defaultValue={2} editMode="popup"
              open={editor === "rating"} onOpenChange={next => changeOpen("rating", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
          <MpForm.Item label="Delivery alerts" validateStatus="danger" help="Add a destination before enabling delivery alerts.">
            <MpSwitch aria-label="Delivery alerts" defaultValue={false} editMode="popup"
              open={editor === "alerts"} onOpenChange={next => changeOpen("alerts", next)} popupContainer={shadow.ownerDocument.body} />
          </MpForm.Item>
        </MpForm>,
        shadow,
      )}
    </section>
  );
}
