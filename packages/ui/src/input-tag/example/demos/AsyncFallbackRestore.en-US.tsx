import { useEffect, useRef, useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

const ids = ["alex", "sam"];
const labels = ["Alex Wang", "Sam Lee"];
const directory = new Map(ids.map((id, index) => [id, labels[index]]));

export default function AsyncFallbackRestore() {
  const [members, setMembers] = useState<InputTagValue>(ids);
  const [saved, setSaved] = useState<InputTagValue>(ids);
  const [names, setNames] = useState<ReadonlyMap<string, string>>(directory);
  const [generation, setGeneration] = useState(0);
  const [read, setRead] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function saveAndReload() {
    const snapshot = Array.isArray(members) ? [...members] : members;
    setSaved(snapshot);
    setMembers(snapshot);
    setGeneration(value => value + 1);
    setNames(new Map());
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNames(directory), 1500);
  }

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>Save and reload. IDs appear until the names arrive, and switching between edit and read preserves the selection.</p>
      <MpInputTag
        key={generation}
        editMode="direct"
        aria-label="Team members"
        value={members}
        onValueChange={setMembers}
        readPretty={read}
        fallbackOption={value => {
          const label = names.get(String(value));
          return label === undefined ? undefined : { value, label };
        }}
      />
      <MpSpace wrap size={12}>
        <MpButton onClick={saveAndReload}>Save and reload</MpButton>
        <MpButton variant="outline" onClick={() => setRead(value => !value)}>
          {read ? "Edit" : "Read"}
        </MpButton>
      </MpSpace>
      <div role="status">{names.size ? "Names loaded" : "Loading names…"}</div>
      <div>
        Saved IDs <code>{JSON.stringify(saved)}</code>
      </div>
    </MpSpace>
  );
}
