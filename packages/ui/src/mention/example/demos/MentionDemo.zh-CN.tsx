import { useState } from "react";
import type { MentionTokenValue } from "@maple-design/ui-react/mention";

const people = [{ value: "xiaoming", label: "小明" }];

export default function MentionDemo() {
  const [content, setContent] = useState<string | null>(
    "请联系 @[shuai.meng] 跟进",
  );
  const [fallbackContent, setFallbackContent] = useState<string | null>("");
  const [names, setNames] = useState<Record<string, string>>({
    "shuai.meng": "孟帅",
    xiaoming: "小明",
  });
  const fallbackOption = (value: MentionTokenValue) => ({
    label: names[String(value)] ?? String(value),
  });

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <p>输入 @ 选择人员；在提及旁按 Backspace 可整体删除。</p>
      <MpMention
        value={content}
        onValueChange={setContent}
        atomic
        type="textarea"
        options={people}
        fallbackOption={fallbackOption}
        aria-label="原子提及"
      />
      <MpButton
        onClick={() =>
          setNames((prev) => ({ ...prev, "shuai.meng": "孟帅（已更新）" }))
        }
      >
        模拟更新姓名
      </MpButton>
      <pre>{content}</pre>
      <p>无候选项时输入 @xiaoming 并按回车，通过 fallback 解析姓名。</p>
      <MpMention
        value={fallbackContent}
        onValueChange={setFallbackContent}
        atomic
        options={[]}
        fallbackOption={fallbackOption}
        aria-label="仅回退"
      />
      <pre>{fallbackContent}</pre>
    </MpSpace>
  );
}
