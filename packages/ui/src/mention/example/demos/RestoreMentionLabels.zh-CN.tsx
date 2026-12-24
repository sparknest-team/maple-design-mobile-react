import { useEffect, useRef, useState } from "react";
import type { MentionTokenValue } from "@maple-design/ui-react/mention";

const initialNames: Record<string, string> = {
  "shuai.meng": "孟帅",
  xiaoming: "小明",
  lisi: "李四",
};

export default function RestoreMentionLabels() {
  const [content, setContent] = useState<string | null>(
    "请联系 @[shuai.meng]、@[xiaoming]、@[lisi]",
  );
  const [saved, setSaved] = useState<string | null>(content);
  const [names, setNames] = useState<Record<string, string>>(initialNames);
  const [generation, setGeneration] = useState(0);
  const [readPretty, setReadPretty] = useState(false);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const fallbackOption = (value: MentionTokenValue) => {
    const label = names[String(value)];
    return label === undefined ? undefined : { label };
  };

  function saveAndReload() {
    setSaved(content);
    if (timerRef.current) clearTimeout(timerRef.current);
    setNames({});
    setGeneration((prev) => prev + 1);
    setLoading(true);
    timerRef.current = setTimeout(() => {
      setNames(initialNames);
      setLoading(false);
    }, 1500);
  }

  return (
    <MpSpace
      direction="column"
      style={{ width: "100%" }}
      size={12}
      data-demo="mention-async-fallback-restore"
    >
      <p>模拟保存后重新初始化：请求期间先显示 ID，姓名返回后自动更新。</p>
      <MpMention
        key={generation}
        value={content}
        onValueChange={setContent}
        atomic
        type="textarea"
        options={[]}
        fallbackOption={fallbackOption}
        readPretty={readPretty}
        aria-label="重新初始化的人员提及"
      />
      <MpSpace wrap>
        <MpButton onClick={saveAndReload}>模拟保存并重新加载</MpButton>
        <MpButton onClick={() => setReadPretty((prev) => !prev)}>
          {readPretty ? "切换到编辑态" : "切换到阅读态"}
        </MpButton>
      </MpSpace>
      <div role="status">{loading ? "正在加载姓名…" : "姓名已加载"}</div>
      <div>
        模拟保存值：<code data-saved-value>{saved}</code>
      </div>
    </MpSpace>
  );
}
