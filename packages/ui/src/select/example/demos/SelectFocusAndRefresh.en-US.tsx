import { useCallback, useRef, useState } from "react";
import type { SelectInstance, SelectOptionsLoader } from "@maple-design/ui-react/select";

const routes = [
  { value: "A17", label: "Harbor" },
  { value: "B23", label: "Pier" },
];

export default function SelectFocusAndRefresh() {
  const field = useRef<SelectInstance>(null);
  const fail = useRef(false);
  const [popup, setPopup] = useState(true);
  const [value, setValue] = useState("A17");
  const [opens, setOpens] = useState(0);
  const [status, setStatus] = useState("");
  const load = useCallback<SelectOptionsLoader>(async query => {
    if (fail.current) {
      fail.current = false;
      throw new Error("Simulated request failure");
    }
    return routes.filter(route => (route.label + " " + route.value).toLowerCase().includes(query.toLowerCase()));
  }, []);

  async function refresh() {
    setStatus("");
    await field.current?.refresh();
  }

  return (
    <section aria-label="Select focus and refresh">
      <MpSpace wrap align="center">
        <MpCheckbox checked={popup} onValueChange={next => setPopup(next === true)}>Popup editing</MpCheckbox>
        <MpButton size="sm" onClick={() => field.current?.focus()}>Focus field</MpButton>
        <MpButton size="sm" onClick={() => field.current?.blur()}>Blur field</MpButton>
        <MpButton size="sm" onClick={() => {fail.current = true; void refresh();}}>Simulate refresh failure</MpButton>
        <MpButton size="sm" onClick={() => void refresh()}>Reload options</MpButton>
      </MpSpace>
      <p role="status">Times opened {opens} · Committed {String(value ?? "")} {status}</p>
      <MpSelect ref={field} aria-label="Shipping stop" editMode={popup ? "popup" : "direct"} value={value} options={load}
        onValueChange={next => setValue(typeof next === "string" ? next : "")} onOpenChange={open => {if (open) setOpens(count => count + 1);}}
        onLoadError={() => setStatus("Loading failed. You can retry.")}
        filterable needConfirm={popup} showExtraOptions={false}
        fallbackOption={id => ({ value: id, label: routes.find(route => route.value === id)?.label ?? String(id) })} />
    </section>
  );
}
