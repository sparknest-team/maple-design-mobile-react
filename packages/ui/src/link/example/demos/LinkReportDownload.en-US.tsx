import { useState, useEffect, useRef, type MouseEvent } from "react";
const href =
  "data:text/plain;charset=utf-8," +
  encodeURIComponent("Example report: ready.");

export default function LinkReportDownload() {
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function prepareDownload(event: MouseEvent) {
    if (ready) return;
    event.preventDefault();
    if (timer.current !== undefined) return;
    setLoading(true);
    timer.current = setTimeout(() => {
      setReady(true);
      setLoading(false);
      timer.current = undefined;
    }, 1000);
  }
  return (
    <>
      {" "}
      <MpSpace size="sm">
        <MpLink href={href} download="report.txt" loading>
          Loading
        </MpLink>
        <MpLink
          href={href}
          download="report.txt"
          loading={loading}
          onClick={prepareDownload}
        >
          {loading
            ? "Preparing"
            : ready
              ? "Download sample report"
              : "Prepare report"}
        </MpLink>
      </MpSpace>
      <p>
        Click or press Enter to prepare the report, then activate the ready link
        to download it. Business code controls loading.
      </p>{" "}
    </>
  );
}
