import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function PageWindow() {
  const [buffer, setBuffer] = useState(2);
  const [more, setMore] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <MpRadio.Group aria-label="Buffer size" editMode="direct" value={buffer}
            options={[0, 1, 2].map(value => ({ value, label: `Buffer ${value}` }))}
            onValueChange={value => setBuffer(Number(value))} />
          <MpSwitch aria-label="Show more" editMode="direct" value={more}
            onValueChange={value => setMore(value === true)} /> Show more
        </div>
        <MpPagination total={500} defaultValue={12} bufferSize={buffer} showMore={more} responsive={false} />
      </div>
    </MpLocaleProvider>
  );
}
