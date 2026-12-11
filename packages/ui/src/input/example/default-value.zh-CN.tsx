import { useState } from "react";
export default function InputDefaultValue() {
  const [seed, setSeed] = useState("A: initial text");
  const [instanceKey, setInstanceKey] = useState(0);
  const [controlled, setControlled] = useState<string | null>("");
  const [updateCount, setUpdateCount] = useState(0);
  const [lastUpdate, setLastUpdate] = useState<string | null>(null);
  const remount = () => {
    setInstanceKey((n) => n + 1);
    setUpdateCount(0);
    setLastUpdate(null);
  };
  return (
    <div>
      <p>
        1. 非受控：defaultValue
        提供初始文字。输入后由组件自己保存新值，下方的默认值变量不会随之变化。
      </p>
      <MpInput
        key={instanceKey}
        editMode="direct"
        defaultValue={seed}
        aria-label="非受控输入框"
        onValueChange={(next) => {
          setLastUpdate(next);
          setUpdateCount((n) => n + 1);
        }}
      />
      <p>
        {" "}
        defaultValue = <code>{seed}</code>
      </p>
      <p role="status">
        {" "}
        onValueChange × {updateCount}; 最近一次用户更新 ={" "}
        <code>
          {lastUpdate === null ? "（尚未触发）" : JSON.stringify(lastUpdate)}
        </code>
      </p>
      <MpSpace wrap>
        <MpButton
          onClick={() =>
            setSeed((current) =>
              current.startsWith("A:") ? "B: new default" : "A: initial text",
            )
          }
        >
          仅修改 defaultValue
        </MpButton>
        <MpButton onClick={remount}>重新挂载输入框</MpButton>
      </MpSpace>
      <p>
        {" "}
        操作顺序：先输入，再修改
        defaultValue，当前文字不会被覆盖；点击重新挂载后，才读取最新的默认值。初始化不会触发
        onValueChange。{" "}
      </p>
      <p>
        2. 受控：value 是数据来源。这里初始值为空字符串，仍优先于
        defaultValue，不会自动填入默认文字。
      </p>
      <MpInput
        value={controlled}
        onValueChange={setControlled}
        editMode="direct"
        defaultValue="This default is ignored"
        aria-label="受控输入框"
      />
      <p role="status">
        {" "}
        value = <code>{JSON.stringify(controlled)}</code>
      </p>
      <MpSpace wrap>
        <MpButton onClick={() => setControlled("Parent supplied text")}>
          从父级设置值
        </MpButton>
        <MpButton onClick={() => setControlled("")}>清空父级值</MpButton>
      </MpSpace>
      <p>
        表单需要初始值时，请初始化父级绑定字段。defaultValue
        不会把初始值写入父级表单。
      </p>
    </div>
  );
}
