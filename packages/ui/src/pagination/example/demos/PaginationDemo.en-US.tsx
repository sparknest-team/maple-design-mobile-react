import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function PaginationDemo() {
  const [page, setPage] = useState(1);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <MpPagination total={50} modelValue={page} onChange={setPage} />
        <span>Current: {page}</span>
      </div>
    </MpLocaleProvider>
  );
}
