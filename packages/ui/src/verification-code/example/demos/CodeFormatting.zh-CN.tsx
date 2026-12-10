import { useState } from "react";

export default function FormatPastedCode() {
  const [value, setValue] = useState<string | null>("");
  const [allowPaste, setAllowPaste] = useState(true);
  return (
    <MpSpace direction="column" size={12}>
      <p style={{ margin: 0 }}>在任意一格粘贴 ab-12-cd。</p>
      <MpSpace wrap size={12} align="center">
        <MpCheckbox checked={allowPaste} onValueChange={next => setAllowPaste(next === true)}>
          允许粘贴
        </MpCheckbox>
        <MpButton variant="outline" size="sm" onClick={() => setValue("")}>清空示例</MpButton>
      </MpSpace>
      <MpVerificationCode aria-label="字母数字验证码" type="alphanumeric" size="sm" length={6} gutter={4}
        value={value} onValueChange={setValue} allowPaste={allowPaste}
        pasteTransform={text => text.replace(/[-\s]/g, "").toUpperCase()}
        formatter={character => character.toUpperCase()}
        separator={index => index === 2 ? <span aria-hidden="true">−</span> : null} />
      <output>{value}</output>
    </MpSpace>
  );
}
