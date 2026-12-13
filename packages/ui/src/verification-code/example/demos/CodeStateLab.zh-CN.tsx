import { useRef, useState } from "react";
import type { VerificationCodeInstance } from "@maple-design/ui-react/verification-code";

export default function SwitchingCodeEditor() {
  const [mode, setMode] = useState<"direct" | "popup">("direct");
  const [accept, setAccept] = useState(true);
  const [value, setValue] = useState<string | null>("12");
  const [finished, setFinished] = useState(0);
  const handle = useRef<VerificationCodeInstance | null>(null);
  const retained = useRef<VerificationCodeInstance | null>(null);
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="编辑模式">
          <MpRadioGroup
            aria-label="编辑模式"
            variant="enclosed"
            size="sm"
            value={mode}
            options={[
              { label: "直接输入", value: "direct" },
              { label: "弹层编辑", value: "popup" },
            ]}
            onValueChange={next => setMode(next === "popup" ? "popup" : "direct")}
          />
        </MpFormItem>
      </MpForm>
      <MpCheckbox checked={accept} onValueChange={next => setAccept(next === true)}>
        接受更新
      </MpCheckbox>
      <MpSpace wrap size={8}>
        <MpButton size="sm" onClick={() => { retained.current = handle.current; }}>保留句柄</MpButton>
        <MpButton size="sm" variant="outline" onClick={() => retained.current?.focus(1)}>聚焦第二格</MpButton>
      </MpSpace>
      <MpVerificationCode ref={handle} aria-label="取件凭证"
        length={4} editMode={mode} value={value} beforeCommit={() => accept}
        onValueChange={next => { if (accept) setValue(next); }}
        onFinish={() => setFinished(count => count + 1)} />
      <output>已保存 {JSON.stringify(value)} · 完成次数 {finished}</output>
    </MpSpace>
  );
}
