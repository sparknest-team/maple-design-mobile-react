import { useState } from "react";
export default function DemoCustomClearIcon() {
  const [customClearValue, setCustomClearValue] = useState("Clear me");
  return (
    <MpInput
      value={customClearValue}
      onValueChange={(next) => setCustomClearValue(next ?? "")}
      clearable
      placeholder="Clearable text"
      renderClearIcon={({ buttonProps }) => (
        <button {...buttonProps} aria-label="Clear">
          <MIconError />
        </button>
      )}
    />
  );
}
