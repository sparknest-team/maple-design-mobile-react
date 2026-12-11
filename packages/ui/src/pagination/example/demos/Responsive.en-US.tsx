import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function Responsive() {
  const [width, setWidth] = useState(360);
  const [responsive, setResponsive] = useState(true);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16, minWidth: 0 }}>
        <MpRadio.Group aria-label="Container width" editMode="direct" value={width}
          options={[280, 360, 480, 640].map(value => ({ value, label: `${value}px` }))}
          onValueChange={value => setWidth(Number(value))} />
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <MpSwitch aria-label="Responsive" editMode="direct" value={responsive}
            onValueChange={value => setResponsive(value === true)} /> Responsive
        </div>
        <div style={{ width, maxWidth: "100%" }}>
          <MpPagination total={250} responsive={responsive} showTotal showJumper showPageSize />
        </div>
      </div>
    </MpLocaleProvider>
  );
}
