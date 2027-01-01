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
        onChange={setLooseValue}
        options={options}
        placeholder="Default: type ar"
        style={{ width: "100%", maxWidth: "320px" }}
        aria-label="Default: type ar"
      />
      <MpAutoComplete
        value={caseSensitiveValue}
        onChange={setCaseSensitiveValue}
        options={options}
        caseSensitive
        placeholder="Case-sensitive: type Ar"
        style={{ width: "100%", maxWidth: "320px" }}
        aria-label="Case-sensitive: type Ar"
      />
    </MpSpace>
  );
}
