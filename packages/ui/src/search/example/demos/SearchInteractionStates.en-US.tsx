import { useState } from "react";

export default function SearchInteractionStates() {
  const [squareValue, setSquareValue] = useState<string | null>("");
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox
          checked={disabled}
          onChange={(next) => setDisabled(Boolean(next))}
        >
          disabled
        </MpCheckbox>
        <MpCheckbox
          checked={readonly}
          onChange={(next) => setReadonly(Boolean(next))}
        >
          readonly
        </MpCheckbox>
      </MpSpace>
      <MpSearch
        value={squareValue}
        onChange={setSquareValue}
        placeholder="Search"
        shape="rounded"
        disabled={disabled}
        readOnly={readonly}
        aria-label="Search"
      />
    </MpSpace>
  );
}
