import { useEffect, useRef, useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

const initialIds = ["shuai.meng", "xiaoming", "lisi"];
const directory: Record<string, string> = {
  "shuai.meng": "Shuai Meng",
  xiaoming: "Alex",
  lisi: "Sam Lee",
};

export default function AsyncFallbackRestore() {
  const [values, setValues] = useState<InputTagValue>(initialIds);
  const [saved, setSaved] = useState<InputTagValue>(initialIds);
  const [names, setNames] = useState<Record<string, string>>(directory);
  const [generation, setGeneration] = useState(0);
  const [readPretty, setReadPretty] = useState(false);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function saveAndReload() {
    const snapshot = Array.isArray(values) ? [...values] : values;
    setSaved(snapshot);
    clearTimeout(timer.current);
    setNames({});
    setValues(snapshot);
    setGeneration((current) => current + 1);
    setLoading(true);
    timer.current = setTimeout(() => {
      setNames(directory);
      setLoading(false);
    }, 1500);
  }

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12} data-demo="input-tag-async-fallback-restore">
      <p style={{ margin: 0 }}>Save and reload to resolve names asynchronously.</p>
      <MpInputTag
        key={generation}
        aria-label="Team members"
        value={values}
        onValueChange={setValues}
        readPretty={readPretty}
        fallbackOption={(value) => {
          const label = names[String(value)];
          return label === undefined ? undefined : { value, label };
        }}
      />
      <MpSpace wrap>
        <MpButton onClick={saveAndReload}>Save and reload</MpButton>
        <MpButton onClick={() => setReadPretty((current) => !current)}>
          {readPretty ? "Edit" : "Read"}
        </MpButton>
      </MpSpace>
      <div role="status">{loading ? "Loading names…" : "Names loaded"}</div>
      <div>
        Saved values: <code data-saved-value>{JSON.stringify(saved)}</code>
      </div>
    </MpSpace>
  );
}
