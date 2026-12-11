import { useState } from "react";
export default function InputCommit() {
  const [value, setValue] = useState<string | null>("Project A");
  const [message, setMessage] = useState("");
  return (
    <MpSpace direction="column">
      <MpInput
        value={value}
        onValueChange={setValue}
        editMode="popup"
        clearable
        emptyValue={null}
        beforeCommit={async (
          { value: next, previousValue },
          _done,
          { signal },
        ) => {
          if (next === previousValue) return true;
          await new Promise((resolve) => setTimeout(resolve, 500));
          if (signal.aborted) return false;
          setMessage("Saved: " + String(next));
          return true;
        }}
      />
      <p role="status">{message}</p>
    </MpSpace>
  );
}
