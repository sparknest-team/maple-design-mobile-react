import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function Sizes() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [elevation, setElevation] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <MpRadio.Group aria-label="Pagination size" editMode="direct" options={[...sizes]} value={size}
          onValueChange={value => setSize(value as typeof size)} />
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}><MpSwitch aria-label="Elevation" editMode="direct" value={elevation}
          onValueChange={value => setElevation(value === true)} /> Elevation</div>
        <MpPagination size={size} elevation={elevation} total={50} showPageSize showJumper aria-label="Pagination" />
      </div>
    </MpLocaleProvider>
  );
}
