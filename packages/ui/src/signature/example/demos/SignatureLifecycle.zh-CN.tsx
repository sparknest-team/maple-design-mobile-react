import { Activity, useEffect, useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function SignatureLifecycle() {
  const pad = useRef<SignatureInstance>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const next = useRef<"none" | "reset" | "pause">("none");
  const [visible, setVisible] = useState(true);
  const [starts, setStarts] = useState(0);
  const [signs, setSigns] = useState(0);
  const [ends, setEnds] = useState(0);
  const [status, setStatus] = useState("触屏落笔后移动；结束事件只表示交互结束");

  useEffect(() => () => clearTimeout(timer.current), []);

  function reset() {
    clearTimeout(timer.current);
    pad.current?.reset();
    setStatus("已重置，需重新落笔");
  }

  function start() {
    clearTimeout(timer.current);
    setStarts(value => value + 1);
    const action = next.current;
    next.current = "none";
    if (action === "none") {
      setStatus("正在书写");
      return;
    }
    setStatus("保持触点，1 秒后取消本次交互");
    timer.current = setTimeout(() => {
      if (action === "reset") reset();
      else {
        setVisible(false);
        setStatus("已停用，恢复后需重新落笔");
      }
    }, 1000);
  }

  function arm(action: "reset" | "pause") {
    next.current = action;
    setStatus("下次落笔后等待 1 秒");
  }

  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <p>先选择自动重置或停用，再用触屏书写并保持触点。后续移动不应延续已取消笔画。</p>
      <Activity mode={visible ? "visible" : "hidden"}>
        <MpSignature ref={pad} role="img" aria-label="签名书写区域" onStart={start}
          onSigning={() => setSigns(value => value + 1)} onEnd={() => {
            clearTimeout(timer.current);
            setEnds(value => value + 1);
            if (visible) setStatus("本次交互已结束");
          }} />
      </Activity>
      <MpSpace wrap>
        <MpButton onClick={() => arm("reset")}>下次自动重置</MpButton>
        <MpButton onClick={() => arm("pause")}>下次自动停用</MpButton>
        <MpButton onClick={() => { setVisible(true); setStatus("已恢复，请重新落笔"); }}>恢复签名区</MpButton>
        <MpButton disabled={!visible} onClick={reset}>立即重置</MpButton>
      </MpSpace>
      <p role="status">start: {starts}；signing: {signs}；end: {ends}；{status}</p>
    </MpSpace>
  );
}
