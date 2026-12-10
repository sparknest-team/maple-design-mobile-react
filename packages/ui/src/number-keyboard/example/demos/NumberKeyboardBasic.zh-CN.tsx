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
        aria-label="安全键盘输入"
        placeholder="点击输入"
        onClick={() => setOpen(true)}
      />
      <MpNumberKeyboard
        value={value}
        onChange={setValue}
        open={open}
        onOpenChange={setOpen}
        maxLength={11}
        title="安全键盘"
      />

      <MpInput
        value={customValue}
        editMode="direct"
        readOnly
        aria-label="自定义主题输入"
        placeholder="自定义主题"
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
