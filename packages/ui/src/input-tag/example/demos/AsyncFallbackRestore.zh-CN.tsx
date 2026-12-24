import { useEffect, useRef, useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

const initialIds = ["shuai.meng", "xiaoming", "lisi"];
const directory: Record<string, string> = {
  "shuai.meng": "孟帅",
  xiaoming: "小明",
  lisi: "李四",
};

export default function AsyncFallbackRestore() {
  const [values, setValues] = useState<InputTagValue>(initialIds);
  const [saved, setSaved] = useState<InputTagValue>(initialIds);
  const [names, setNames] = useState<Record<string, string>>(directory);
  const [generation, setGeneration] = useState(0);
  const [readPretty, setReadPretty] = useState(false);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function saveAndReload() {
    const snapshot = Array.isArray(values) ? [...values] : values;
    setSaved(snapshot);
    clearTimeout(timer.current);
    setNames({});
    setValues(snapshot);
    setGeneration((current) => current + 1);
    setLoading(true);
    timer.current = setTimeout(() => {
      setNames(directory);
      setLoading(false);
    }, 1500);
  }

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12} data-demo="input-tag-async-fallback-restore">
      <p style={{ margin: 0 }}>模拟保存后重新初始化：请求期间先显示 ID，姓名返回后自动更新。</p>
      <MpInputTag
        key={generation}
        aria-label="成员"
        value={values}
        onValueChange={setValues}
        readPretty={readPretty}
        fallbackOption={(value) => {
          const label = names[String(value)];
          return label === undefined ? undefined : { value, label };
        }}
      />
      <MpSpace wrap>
        <MpButton onClick={saveAndReload}>模拟保存并重新加载</MpButton>
        <MpButton onClick={() => setReadPretty((current) => !current)}>
          {readPretty ? "切换到编辑态" : "切换到阅读态"}
        </MpButton>
      </MpSpace>
      <div role="status">{loading ? "正在加载姓名…" : "姓名已加载"}</div>
      <div>
        模拟保存值：<code data-saved-value>{JSON.stringify(saved)}</code>
      </div>
    </MpSpace>
  );
}
