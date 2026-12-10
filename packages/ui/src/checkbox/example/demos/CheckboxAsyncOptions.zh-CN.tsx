import { useCallback, useEffect, useRef, useState } from "react";

const options = [
  { value: "A", label: "设备 A" },
  { value: "B", label: "设备 B" },
  { value: "X", label: "停用设备", disabled: true },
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
    <section aria-label="异步复选项">
      <p>加载期间切为只读，再返回旧请求，观察它是否改变当前选项。</p>
      <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>设为只读</MpCheckbox>{" "}
      <MpButton onClick={() => setValue(["B"])}>从外部设为设备 B</MpButton>{" "}
      <MpButton disabled={!pending} onClick={resolveFirst}>返回最早请求</MpButton>
      <p role="status">已选值 {value?.join(", ")} · 等待返回 {pending} · 已取消 {aborted}</p>
      <MpCheckbox.Group aria-label="待核对设备" editMode="direct" readOnly={readOnly} value={value} onValueChange={setValue} options={load} />
    </section>
  );
}
