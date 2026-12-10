import { useState } from "react";

export default function NumberKeyboardBasic() {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [customValue, setCustomValue] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  return (
    <div>
      <MpInput
        value={value}
        editMode="direct"
        readOnly
        aria-label="Secure keyboard input"
        placeholder="Click to type"
        onClick={() => setOpen(true)}
      />
      <MpNumberKeyboard
        value={value}
        onChange={setValue}
        open={open}
        onOpenChange={setOpen}
        maxLength={11}
        title="Secure keyboard"
      />

      <MpInput
        value={customValue}
        editMode="direct"
        readOnly
        aria-label="Custom theme input"
        placeholder="Custom theme"
        style={{ marginTop: 16 }}
        onClick={() => setShowCustom(true)}
      />
      <MpNumberKeyboard
        value={customValue}
        onChange={setCustomValue}
        open={showCustom}
        onOpenChange={setShowCustom}
        theme="custom"
        extraKey="."
      />
    </div>
  );
}
