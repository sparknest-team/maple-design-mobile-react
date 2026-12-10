import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const stops = Array.from({length:240}, (_,index) => ({
  value: index + 1, label: `Stop ${(index + 1)}`,
}));

export default function SelectVirtualScroll() {
  const [value, setValue] = useState<string | number>(1);
  const [scroll, setScroll] = useState(0);
  const [bottom, setBottom] = useState(0);
  return (
    <MpLocaleProvider locale="en-US" messages={{"en-US": enUS}}>
      <div style={{ maxWidth: 360 }}>
        <MpSelect aria-label="Delivery stop" editMode="direct" value={value} options={stops} onValueChange={next => setValue(typeof next === "number" || typeof next === "string" ? next : "")}
          virtualListProps={{ height: 200, estimatedSize: 32 }}
          onDropdownScroll={event => setScroll(Math.round((event.target as HTMLElement).scrollTop))}
          onDropdownReachBottom={() => setBottom(count => count + 1)}
          footer={<p style={{ paddingInline: 8 }}>Scroll position {scroll} px · Reached bottom {bottom}</p>} />
        <p>Selected stop <output>{String(value)}</output></p>
      </div>
    </MpLocaleProvider>
  );
}
