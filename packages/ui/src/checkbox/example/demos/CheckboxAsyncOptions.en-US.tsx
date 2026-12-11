import { useCallback, useEffect, useRef, useState } from "react";

const options = [
  { value: "A", label: "Device A" },
  { value: "B", label: "Device B" },
  { value: "X", label: "Disabled device", disabled: true },
];

export default function CheckboxAsyncOptions() {
  const [value, setValue] = useState<(string | number | boolean)[] | null>(["A"]);
  const [readOnly, setReadOnly] = useState(false);
  const [pending, setPending] = useState(0);
  const [aborted, setAborted] = useState(0);
  const waiting = useRef<{ finish: () => void }[]>([]);
  const load = useCallback((_query: string, { signal }: { signal: AbortSignal }) =>
    new Promise<typeof options>(resolve => {
      waiting.current.push({ finish: () => resolve(options) });
      setPending(waiting.current.length);
      signal.addEventListener("abort", () => setAborted(count => count + 1), { once: true });
    }), []);

  useEffect(() => () => {
    for (const request of waiting.current.splice(0)) request.finish();
  }, []);

  function resolveFirst() {
    waiting.current.shift()?.finish();
    setPending(waiting.current.length);
  }

  return (
    <section aria-label="Async checkbox options">
      <p>Switch to read-only while loading, then resolve the old request and observe the available options.</p>
      <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>Set read-only</MpCheckbox>{" "}
      <MpButton onClick={() => setValue(["B"])}>Set Device B externally</MpButton>{" "}
      <MpButton disabled={!pending} onClick={resolveFirst}>Resolve oldest request</MpButton>
      <p role="status">Selected {value?.join(", ")} · Pending responses {pending} · Cancelled {aborted}</p>
      <MpCheckbox.Group aria-label="Devices to review" editMode="direct" readOnly={readOnly} value={value} onValueChange={setValue} options={load} />
    </section>
  );
}
