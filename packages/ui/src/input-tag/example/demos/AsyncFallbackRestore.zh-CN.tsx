import { useEffect, useRef, useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

const ids = ["alex", "sam"];
const labels = ["王小明", "李思"];
const directory = new Map(ids.map((id, index) => [id, labels[index]]));

export default function AsyncFallbackRestore() {
  const [members, setMembers] = useState<InputTagValue>(ids);
  const [saved, setSaved] = useState<InputTagValue>(ids);
  const [names, setNames] = useState<ReadonlyMap<string, string>>(directory);
  const [generation, setGeneration] = useState(0);
  const [read, setRead] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function saveAndReload() {
    const snapshot = Array.isArray(members) ? [...members] : members;
    setSaved(snapshot);
    setMembers(snapshot);
    setGeneration(value => value + 1);
    setNames(new Map());
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNames(directory), 1500);
  }

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>保存并重新加载。名称返回前显示 ID，读写切换会保留当前选择。</p>
      <MpInputTag
        key={generation}
        editMode="direct"
        aria-label="成员"
        value={members}
        onValueChange={setMembers}
        readPretty={read}
        fallbackOption={value => {
          const label = names.get(String(value));
          return label === undefined ? undefined : { value, label };
        }}
      />
      <MpSpace wrap size={12}>
        <MpButton onClick={saveAndReload}>保存并重新加载</MpButton>
        <MpButton variant="outline" onClick={() => setRead(value => !value)}>
          {read ? "切换到编辑态" : "切换到阅读态"}
        </MpButton>
      </MpSpace>
      <div role="status">{names.size ? "名称已加载" : "正在加载名称…"}</div>
      <div>
        已保存的 ID <code>{JSON.stringify(saved)}</code>
      </div>
    </MpSpace>
  );
}
