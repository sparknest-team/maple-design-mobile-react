import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const stops = ["North depot", "River terminal"];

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
  const [value, setValue] = useState<string | null>("Depot");
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <section>
      <MpAutoComplete aria-label="Delivery stop" editMode="popup" value={value}
        options={loadStops} shouldOpen={() => true} needConfirm onValueChange={setValue} />
      <output aria-label="Saved stop">{value}</output>
    </section>
  </MpLocaleProvider>;
}
