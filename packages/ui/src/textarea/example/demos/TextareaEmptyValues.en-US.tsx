import { useState } from "react";
const emptyValues = [undefined, null, "", "CLEARED"];
export default function TextareaEmptyValues() {
  const [direct, setDirect] = useState<string | null>("Direct draft"),
    [deferred, setDeferred] = useState<string | null>("Deferred draft"),
    [sentinel, setSentinel] = useState(false);
  const emptyValue = sentinel ? "CLEARED" : null;
  return (
    <MpSpace direction="column">
      <MpSpace wrap>
        <MpButton onClick={() => setSentinel((v) => !v)}>
          Toggle empty value
        </MpButton>
        <MpButton
          onClick={() => {
            setDirect("Direct draft");
            setDeferred("Deferred draft");
          }}
        >
          Reset values
        </MpButton>
      </MpSpace>
      <p role="status">empty-value: {JSON.stringify(emptyValue)}</p>
      <MpTextarea
        value={direct}
        onValueChange={setDirect}
        editMode="direct"
        emptyValue={emptyValue}
        emptyValues={emptyValues}
        clearable
        aria-label="Direct text"
        placeholder="Direct edit"
      />
      <MpTextarea
        value={deferred}
        onValueChange={setDeferred}
        editMode="popup"
        emptyValue={emptyValue}
        emptyValues={emptyValues}
        clearable
        aria-label="Deferred text"
        placeholder="Deferred edit"
      />
      <p>
        Switch the empty value before clearing. Confirm the deferred edit to
        update the model.
      </p>
      <pre>{JSON.stringify({ direct, deferred })}</pre>
    </MpSpace>
  );
}
