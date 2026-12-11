import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function AuxiliaryControls() {
  const [page, setPage] = useState(5);
  const [size, setSize] = useState(10);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
        <section data-comparison-scene="show-total" style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Custom total slot</h4>
          <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
            <MpPagination total={200} showTotal renderTotal={({ total }) => `${total} records`} />
          </div>
        </section>
        <section data-comparison-scene="show-page-size" style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Page size and shared selector options</h4>
          <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
            <MpPagination total={200} modelValue={page} onChange={setPage} pageSize={size}
                onPageSizeChange={setSize} showPageSize pageSizeOptions={[10, 20, 50, 100]}
                pageSizeProps={{ placement: "bottom-start" }} />
              <span>Current: {page} · Page size: {size}</span>
          </div>
        </section>
        <section data-comparison-scene="show-jumper" style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Jumper and prefix/suffix slots</h4>
          <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
            <MpPagination total={200} showJumper responsive={false} jumperPrepend="Go to" jumperAppend="page" />
          </div>
        </section>
      </div>
    </MpLocaleProvider>
  );
}
