import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";

type Choice = "checkbox" | "checkbox-group" | "radio" | "radio-group";

export default function ShadowChoiceDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [kind, setKind] = useState<Choice>("checkbox");
  const [open, setOpen] = useState(false);
  const hint = useId();
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  const editor = {
    editMode: "popup", open, onOpenChange: setOpen,
    popupContainer: shadow?.ownerDocument.body, "aria-label": "Delivery alerts",
  } as const;
  const fields = {
    checkbox: <MpCheckbox {...editor}>Text message</MpCheckbox>,
    "checkbox-group": <MpCheckbox.Group {...editor} defaultValue={["sms"]}>
      <MpCheckbox value="sms" aria-describedby={hint}>Text message</MpCheckbox>
      <MpCheckbox value="email">Email</MpCheckbox>
    </MpCheckbox.Group>,
    radio: <MpRadio {...editor} value="sms" defaultValue="sms">Text message</MpRadio>,
    "radio-group": <MpRadio.Group {...editor} defaultValue="sms">
      <MpRadio value="sms" aria-describedby={hint}>Text message</MpRadio>
      <MpRadio value="email">Email</MpRadio>
    </MpRadio.Group>,
  };
  return <section>
    <MpSpace wrap align="center">
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Control"
        value={kind}
        options={[
          { label: "Checkbox", value: "checkbox" },
          { label: "Checkbox group", value: "checkbox-group" },
          { label: "Radio", value: "radio" },
          { label: "Radio group", value: "radio-group" },
        ]}
        onValueChange={next => {
          if (next === "checkbox" || next === "checkbox-group" || next === "radio" || next === "radio-group") {
            setOpen(false);
            setKind(next);
          }
        }}
      />
      <MpButton size="sm" onClick={() => setOpen(true)}>Open choice editor</MpButton>
    </MpSpace>
    <p id={hint}>Text messages use your mobile number.</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <MpForm key={kind} layout="vertical">
        <MpForm.Item label="Delivery alerts" validateStatus="danger" help="Add a destination before enabling delivery alerts.">{fields[kind]}</MpForm.Item>
      </MpForm>, shadow,
    )}
  </section>;
}
