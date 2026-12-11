import { useRef, useState } from "react";
import type { SplitButtonInstance } from "@maple-design/ui-react/split-button";

export default function SplitButtonRetainedOpen() {
  const api = useRef<SplitButtonInstance>(null);
  const [locked, setLocked] = useState(true);
  const [saved, setSaved] = useState<(() => void) | null>(null);
  const [result, setResult] = useState("");

  function remember() {
    const open = api.current?.open;
    if (open) setSaved(() => open);
  }

  return (
    <MpSpace direction="column" align="flex-start" size={12}>
      <MpCheckbox checked={locked} onValueChange={v => setLocked(v === true)}>禁用导出菜单</MpCheckbox>
      <MpSpace wrap>
        <MpButton onClick={remember}>保存打开方法</MpButton>
        <MpButton disabled={!saved} onClick={() => saved?.()}>调用保存的方法</MpButton>
      </MpSpace>
      <MpSplitButton
        ref={api}
        triggerButtonProps={{ disabled: locked, "aria-label": "其他导出选项" }}
        content={<MpMenuOption value="csv">CSV</MpMenuOption>}
        onClick={() => setResult("已选择默认导出")}
        onSelect={() => setResult("已选择 CSV")}
      >
        导出
      </MpSplitButton>
      <p role="status" style={{ margin: 0 }}>{result}</p>
    </MpSpace>
  );
}
