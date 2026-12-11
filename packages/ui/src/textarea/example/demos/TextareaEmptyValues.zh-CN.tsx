import { useState } from "react";
const emptyValues = [undefined, null, "", "CLEARED"];
export default function TextareaEmptyValues() {
  const [direct, setDirect] = useState<string | null>("Direct draft"),
    [deferred, setDeferred] = useState<string | null>("Deferred draft"),
    [sentinel, setSentinel] = useState(false);
  const emptyValue = sentinel ? "CLEARED" : null;
  return (
    <MpSpace direction="column">
      <MpSpace wrap>
        <MpButton onClick={() => setSentinel((v) => !v)}>切换清空值</MpButton>
        <MpButton
          onClick={() => {
            setDirect("Direct draft");
            setDeferred("Deferred draft");
          }}
        >
          重置示例
        </MpButton>
      </MpSpace>
      <p role="status">empty-value: {JSON.stringify(emptyValue)}</p>
      <MpTextarea
        value={direct}
        onValueChange={setDirect}
        editMode="direct"
        emptyValue={emptyValue}
        emptyValues={emptyValues}
        clearable
        aria-label="直接编辑文本"
        placeholder="直接编辑"
      />
      <MpTextarea
        value={deferred}
        onValueChange={setDeferred}
        editMode="popup"
        emptyValue={emptyValue}
        emptyValues={emptyValues}
        clearable
        aria-label="延迟编辑文本"
        placeholder="延迟编辑"
      />
      <p>切换清空值再清空；延迟编辑确认后回写。</p>
      <pre>{JSON.stringify({ direct, deferred })}</pre>
    </MpSpace>
  );
}
