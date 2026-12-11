import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function Simple() {
  const [page, setPage] = useState(3);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <MpPagination total={200} modelValue={page} onChange={setPage} simple showTotal showPageSize />
      </div>
    </MpLocaleProvider>
  );
}
