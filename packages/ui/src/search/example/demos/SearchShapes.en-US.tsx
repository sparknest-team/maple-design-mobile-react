import { enUS } from "@maple-design/ui-react/locale";

export default function SearchShapes() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8 }}>
        <MpSearch shape="default" label="Default search" placeholder="Search warehouses" />
        <MpSearch shape="rounded" label="Rounded search" placeholder="Search stores" />
        <MpSearch shape="pill" label="Pill search" placeholder="Search orders" />
      </div>
    </MpLocaleProvider>
  );
}
