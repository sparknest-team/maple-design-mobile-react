import { useState } from "react";
const options = ["Arco", "Maple", "Cedar"];

export default function CaseSensitive() {
  const [looseValue, setLooseValue] = useState<string | null>("");
  const [caseSensitiveValue, setCaseSensitiveValue] = useState<string | null>(
    "",
  );
  return (
    <MpSpace direction="column" size="md">
      <MpAutoComplete
        value={looseValue}
        onValueChange={setLooseValue}
        options={options}
        placeholder="默认：输入 ar"
        style={{ width: "100%", maxWidth: "320px" }}
        aria-label="默认：输入 ar"
      />
      <MpAutoComplete
        value={caseSensitiveValue}
        onValueChange={setCaseSensitiveValue}
        options={options}
        caseSensitive
        placeholder="区分大小写：输入 Ar"
        style={{ width: "100%", maxWidth: "320px" }}
        aria-label="区分大小写：输入 Ar"
      />
    </MpSpace>
  );
}
