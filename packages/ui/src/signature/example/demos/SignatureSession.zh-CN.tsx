import { Activity, useEffect, useRef, useState } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

type Action = "none" | "reset" | "pause";

export default function SignatureSession() {
  const pad = useRef<SignatureInstance>(null);
  const saved = useRef<SignatureInstance | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [action, setAction] = useState<Action>("none");
  const [visible, setVisible] = useState(true);
  const [preview, setPreview] = useState<string>();
  const [starts, setStarts] = useState(0);
  const [updates, setUpdates] = useState(0);
  const [ends, setEnds] = useState(0);

  function clearTimer() {
    clearTimeout(timer.current);
    timer.current = undefined;
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function start() {
    setStarts(value => value + 1);
    setPreview(undefined);
    clearTimer();
    if (action === "none") return;
    setAction("none");
    timer.current = setTimeout(() => {
      timer.current = undefined;
      if (action === "reset") pad.current?.reset();
      else {
        saved.current = pad.current;
        setVisible(false);
      }
    }, 1000);
  }

  function end() {
    clearTimer();
    setEnds(value => value + 1);
  }

  return <section>
    <p>选择自动重置或暂停后开始书写，保持手指接触画布。</p>
    <MpRadio.Group
      variant="enclosed"
      size="sm"
      aria-label="下一笔开始时"
      value={action}
      options={[
        { label: "不自动处理", value: "none" },
        { label: "一秒后重置", value: "reset" },
        { label: "一秒后暂停", value: "pause" },
      ]}
      onValueChange={next => {
        if (next === "none" || next === "reset" || next === "pause") setAction(next);
      }}
    />
    <Activity mode={visible ? "visible" : "hidden"}>
      <MpSignature ref={pad} role="img" aria-label="签名板" onStart={start}
        onSigning={() => setUpdates(value => value + 1)} onEnd={end} />
    </Activity>
    <MpSpace wrap>
      <MpButton size="sm" disabled={visible} onClick={() => saved.current?.reset()}>清空暂停中的签名</MpButton>
      <MpButton size="sm" disabled={visible} onClick={() => setVisible(true)}>恢复签名板</MpButton>
      <MpButton size="sm" disabled={!visible} onClick={() => setPreview(pad.current?.confirm())}>预览当前笔迹</MpButton>
    </MpSpace>
    <p>
      <span aria-hidden="true">开始 </span><output aria-label="开始次数">{starts}</output>
      <span aria-hidden="true"> · 书写 </span><output aria-label="书写次数">{updates}</output>
      <span aria-hidden="true"> · 结束 </span><output aria-label="结束次数">{ends}</output>
    </p>
    {preview ? <img src={preview} alt="当前笔迹" style={{maxWidth: "100%"}} />
      : preview === "" && <p role="status">签名板为空</p>}
  </section>;
}
