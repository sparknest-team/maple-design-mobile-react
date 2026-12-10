import { useState } from "react";

const teammates = [{ value: "teammate-1", label: "小林" }];

function search(query: string, { signal }: { signal: AbortSignal }): Promise<typeof teammates> {
  return new Promise(resolve => {
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve(teammates.filter(option => option.label.toLowerCase().includes(query.toLowerCase())));
    }, 800);
    function cancel() {
      clearTimeout(timer);
      resolve([]);
    }
    signal.addEventListener("abort", cancel, { once: true });
  });
}

export default function ReadOnlySearch() {
  const [readOnly, setReadOnly] = useState(false);
  return (
    <MpMention
      aria-label="远程同事搜索"
      placeholder="输入 @小 搜索同事"
      options={search}
      minSearchLength={1}
      readOnly={readOnly}
      suffix={
        <span onMouseDown={event => event.preventDefault()} style={{ display: "inline-flex", alignItems: "center" }}>
          <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>
            只读
          </MpCheckbox>
        </span>
      }
    />
  );
}
