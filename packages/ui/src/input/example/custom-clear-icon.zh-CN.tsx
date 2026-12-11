import { useState } from "react";
export default function DemoCustomClearIcon() {
  const [customClearValue, setCustomClearValue] = useState("Clear me");
  return (
    <MpInput
      value={customClearValue}
      onValueChange={(next) => setCustomClearValue(next ?? "")}
      clearable
      placeholder="可清除文本"
      renderClearIcon={({ buttonProps }) => (
        <button {...buttonProps} aria-label="清空">
          <MIconError />
        </button>
      )}
    />
  );
}
