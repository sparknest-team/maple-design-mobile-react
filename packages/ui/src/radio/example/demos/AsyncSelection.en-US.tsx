import { useEffect, useRef, useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

const devices = [
  { label: "Remote device", value: "remote" },
  { label: "Device A", value: "a" },
  { label: "Disabled device", value: "locked", disabled: true },
];

export default function AsyncSelection() {
  const [value, setValue] = useState<RadioValue | null>("remote");
  const [options, setOptions] = useState<typeof devices>([]);
  const [manual, setManual] = useState(false);
  const [loading, setLoading] = useState(false);
  const [applied, setApplied] = useState(0);
  const [ignored, setIgnored] = useState(0);
  const [changes, setChanges] = useState(0);
  const [pending, setPending] = useState(0);
  const queued = useRef<Array<() => void>>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const version = useRef(0);
  const sequence = useRef(0);

  useEffect(() => () => {
    clearTimeout(timer.current);
    queued.current = [];
    version.current++;
  }, []);

  function cancel() {
    clearTimeout(timer.current);
    version.current++;
    setLoading(false);
  }

  function remove() {
    cancel();
    setOptions([]);
  }

  function load() {
    cancel();
    const ticket = version.current;
    const id = ++sequence.current;
    setLoading(true);
    function complete() {
      if (ticket !== version.current) {
        setIgnored(count => count + 1);
        return;
      }
      setApplied(id);
      setOptions(devices);
      setLoading(false);
    }
    if (manual) {
      queued.current.push(complete);
      setPending(queued.current.length);
    } else {
      timer.current = setTimeout(complete, 800);
    }
  }

  function settle(latest: boolean) {
    const complete = latest ? queued.current.pop() : queued.current.shift();
    setPending(queued.current.length);
    complete?.();
  }

  return <MpSpace className="radio-async-demo" direction="column">
    <p>Values survive loading and removing options:{value}</p>
    <MpCheckbox editMode="direct" checked={manual} onValueChange={next => {
      setManual(next === true);
      remove();
    }}>Manual responses / Manual responses</MpCheckbox>
    <MpSpace wrap>
      <MpButton size="sm" onClick={load}>Load options</MpButton>
      <MpButton size="sm" onClick={remove}>Remove options</MpButton>
      <MpButton size="sm" onClick={() => setValue("a")}>Set Device A</MpButton>
      <MpButton size="sm" onClick={() => setValue(null)}>Clear selection</MpButton>
      <MpButton size="sm" disabled={!pending} onClick={() => settle(false)}>Resolve oldest load</MpButton>
      <MpButton size="sm" disabled={!pending} onClick={() => settle(true)}>Resolve newest load</MpButton>
    </MpSpace>
    <p aria-live="polite">{loading ? "Loading. Remove the options before completion to cancel this request." : "Loading preserves the current selection and keyboard focus."}</p>
    <MpRadio.Group editMode="direct" value={value} onValueChange={setValue} options={options}
      onChange={() => setChanges(count => count + 1)} />
    <p>User changes: {changes}</p>
    <p role="status">Applied: {applied} · Ignored: {ignored} · Pending: {pending}</p>
  </MpSpace>;
}
