import { enUS } from "@maple-design/ui-react/locale";

export default function SearchShapes() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8 }}>
        <MpSearch shape="round" label="Round search" placeholder="Search stores" />
        <MpSearch shape="square" label="Square search" placeholder="Search warehouses" />
      </div>
    </MpLocaleProvider>
  );
}
