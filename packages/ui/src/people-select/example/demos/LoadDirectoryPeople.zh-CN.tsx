import { useRef, useState } from "react";
import type { PeopleSelectInstance, PeopleSelectOptionsLoader, PeopleSelectValue } from "@maple-design/ui-react/people-select";

const directory = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

const findPeople: PeopleSelectOptionsLoader = (query, { signal }) => {
  signal.throwIfAborted();
  const match = query.trim().toLowerCase();
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve(directory.filter(person =>
        person.value.includes(match) || person.label.toLowerCase().includes(match)
      ));
    }, match ? 320 : 150);
    function abort() {
      window.clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener("abort", abort, { once: true });
  });
};

export default function LoadDirectoryPeople() {
  const field = useRef<PeopleSelectInstance>(null);
  const [value, setValue] = useState<PeopleSelectValue>("lin");
  const [status, setStatus] = useState("");
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <MpPeopleSelect ref={field} value={value} onValueChange={setValue} options={findPeople}
        aria-label="值班联系人" searchDelay={140}
        onLoadError={() => setStatus("通讯录加载失败")}
        onSearch={() => setStatus("")} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <MpButton onClick={() => field.current?.focus()}>聚焦通讯录</MpButton>
        <MpButton onClick={() => { setStatus(""); void field.current?.refresh(); }}>刷新通讯录</MpButton>
      </div>
      <output aria-live="polite">{status || directory.find(person => person.value === value)?.label}</output>
    </div>
  );
}
