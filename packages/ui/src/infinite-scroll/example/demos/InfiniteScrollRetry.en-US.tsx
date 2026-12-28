import { useEffect, useRef, useState } from "react";
import type { InfiniteScrollStatus } from "@maple-design/ui-react/infinite-scroll";

export default function InfiniteScrollRetry() {
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState<InfiniteScrollStatus>("idle");
  const timer = useRef<number | undefined>(undefined);
  const failedOnce = useRef(false);

  const interrupted = useRef(false);
  useEffect(() => {
    if (interrupted.current) {
      interrupted.current = false;
      setStatus("idle");
    }
    return () => {
      interrupted.current = timer.current !== undefined;
      window.clearTimeout(timer.current);
      timer.current = undefined;
    };
  }, []);

  function load() {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      if (!failedOnce.current && count === 12) {
        failedOnce.current = true;
        setStatus("error");
        return;
      }
      const next = count + 12;
      setCount(next);
      setStatus(next >= 48 ? "finished" : "idle");
    }, 500);
  }

  const items = Array.from({ length: count }, (_, index) => `List item ${index + 1}`);
  return (
    <div ref={setScroller} role="region" aria-label="Scrollable list" tabIndex={0} style={{ height: 280, overflowY: "auto", background: "var(--mp-sys-color-surface-page)" }}>
      <MpInfiniteScroll status={status} target={scroller ?? undefined} onStatusChange={setStatus} onLoad={load} onRetry={load}
        error={retry => <>Load failed. <MpButton variant="text" size="sm" status="primary" onClick={retry}>Try again</MpButton></>}>
        {items.map(item => <MpCell key={item}>{item}</MpCell>)}
      </MpInfiniteScroll>
    </div>
  );
}
