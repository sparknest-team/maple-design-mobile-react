import { useState } from "react";

export default function FormatPastedCode() {
  const [value, setValue] = useState<string | null>("");
  const [allowPaste, setAllowPaste] = useState(true);
  return (
    <MpSpace direction="column" size={12}>
      <p style={{ margin: 0 }}>Paste ab-12-cd into any cell.</p>
      <MpSpace wrap size={12} align="center">
        <MpCheckbox checked={allowPaste} onValueChange={next => setAllowPaste(next === true)}>
          Allow paste
        </MpCheckbox>
        <MpButton variant="outline" size="sm" onClick={() => setValue("")}>Clear example</MpButton>
      </MpSpace>
      <MpVerificationCode aria-label="Alphanumeric code" type="alphanumeric" size="sm" length={6} gutter={4}
        value={value} onValueChange={setValue} allowPaste={allowPaste}
        pasteTransform={text => text.replace(/[-\s]/g, "").toUpperCase()}
        formatter={character => character.toUpperCase()}
        separator={index => index === 2 ? <span aria-hidden="true">−</span> : null} />
      <output>{value}</output>
    </MpSpace>
  );
}
