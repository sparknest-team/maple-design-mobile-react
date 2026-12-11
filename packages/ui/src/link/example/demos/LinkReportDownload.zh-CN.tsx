import { useState, useEffect, useRef, type MouseEvent } from "react";
const href =
  "data:text/plain;charset=utf-8," + encodeURIComponent("示例报告：准备完成。");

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
          加载中
        </MpLink>
        <MpLink
          href={href}
          download="report.txt"
          loading={loading}
          onClick={prepareDownload}
        >
          {loading ? "准备中" : ready ? "下载示例报告" : "准备下载报告"}
        </MpLink>
      </MpSpace>
      <p>
        首次点击或按 Enter
        准备报告；完成后再次激活链接，浏览器下载文本文件。loading
        由业务手动控制。
      </p>{" "}
    </>
  );
}
