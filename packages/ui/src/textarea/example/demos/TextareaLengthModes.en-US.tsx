import { useState } from "react";
export default function DemoTextareaLengthModes() {
  const [limitedValue, setLimitedValue] = useState("");
  return (
    <>
      <p>
        Length counts UTF-16 code units. An emoji that does not fit is omitted
        without splitting its surrogate pair.
      </p>
      <MpTextarea
        value={limitedValue}
        onValueChange={(next) => setLimitedValue(next ?? "")}
        clearable
        maxLength={100}
        showWordLimit
        placeholder="Up to 100 characters"
        resize
        rows={4}
        variant="outline"
      />
    </>
  );
}
