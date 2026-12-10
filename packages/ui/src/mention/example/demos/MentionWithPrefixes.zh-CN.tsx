import { useState } from "react";

const topics = [
  { value: "review", label: "评审" },
  { value: "release", label: "发布" },
];

export default function MentionWithPrefixes() {
  const [message, setMessage] = useState<string | null>("");
  const [prefix, setPrefix] = useState("");
  return (
    <div>
      <MpMention atomic prefix={["@", "##"]} options={topics} aria-label="发布记录"
        placeholder="用 @ 或 ## 查找建议"
        onSearch={(_, trigger) => setPrefix(trigger)} value={message} onValueChange={setMessage} />
      <output aria-live="polite">{prefix && `当前触发字符: ${prefix} · ${message ?? ""}`}</output>
    </div>
  );
}
