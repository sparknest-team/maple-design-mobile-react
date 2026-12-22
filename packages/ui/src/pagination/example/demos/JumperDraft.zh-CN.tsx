import { useRef, useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function JumperDraft() {
  const [compact, setCompact] = useState(true);
  const [page, setPage] = useState(4);
  const region = useRef<HTMLDivElement>(null);

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <MpButton size="sm" onPointerDown={event => {
          const input = region.current?.querySelector("input");
          if (input && input.ownerDocument.activeElement === input) event.preventDefault();
        }} onClick={() => setCompact(value => !value)}>
          {compact ? "展开分页" : "收窄分页"}
        </MpButton>
        <p role="status">当前页 {page}</p>
        <div ref={region} style={{ width: compact ? 210 : 540, maxWidth: "100%" }}>
          <MpPagination aria-label="订单分页" total={120} modelValue={page} onChange={setPage} compactBreakpoint={250} />
        </div>
      </section>
    </MpLocaleProvider>
  );
}
