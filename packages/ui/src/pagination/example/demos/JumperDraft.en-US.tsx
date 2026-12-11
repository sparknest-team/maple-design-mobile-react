import { useRef, useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function JumperDraft() {
  const [compact, setCompact] = useState(true);
  const [page, setPage] = useState(4);
  const region = useRef<HTMLDivElement>(null);

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section>
        <button type="button" onPointerDown={event => {
          const input = region.current?.querySelector("input");
          if (input && input.ownerDocument.activeElement === input) event.preventDefault();
        }} onClick={() => setCompact(value => !value)}>
          {compact ? "Expand pagination" : "Narrow pagination"}
        </button>
        <p role="status">Current page {page}</p>
        <div ref={region} style={{ width: compact ? 210 : 540, maxWidth: "100%" }}>
          <MpPagination aria-label="Order pagination" total={120} modelValue={page} onChange={setPage} compactBreakpoint={250} />
        </div>
      </section>
    </MpLocaleProvider>
  );
}
