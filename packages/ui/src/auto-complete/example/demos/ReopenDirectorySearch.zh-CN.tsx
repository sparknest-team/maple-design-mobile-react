import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const stops = ["北站", "河畔码头"];

const loadStops = (query: string, { signal }: { signal: AbortSignal }) => new Promise<string[]>(resolve => {
  const finish = () => {
    signal.removeEventListener("abort", cancel);
    resolve(stops.filter(stop => stop.toLowerCase().includes(query.toLowerCase())));
  };
  const cancel = () => {
    clearTimeout(timer);
    resolve([]);
  };
  const timer = setTimeout(finish, 300);
  if (signal.aborted) cancel();
  else signal.addEventListener("abort", cancel, { once: true });
});

export default function ReopenDirectorySearch() {
  const [value, setValue] = useState<string | null>("仓库");
  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <section>
      <MpAutoComplete aria-label="配送站点" editMode="popup" value={value}
        options={loadStops} shouldOpen={() => true} needConfirm onValueChange={setValue} />
      <output aria-label="已保存站点">{value}</output>
    </section>
  </MpLocaleProvider>;
}
