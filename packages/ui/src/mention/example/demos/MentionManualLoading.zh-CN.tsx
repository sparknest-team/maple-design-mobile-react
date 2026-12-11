import { useState } from "react";

const people = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

export default function MentionManualLoading() {
  const [message, setMessage] = useState<string | null>("");
  const [loading, setLoading] = useState(false);
  return (
    <MpSpace direction="column" size={12}>
      <MpSpace align="center" size={8}>
        <MpSwitch value={loading} aria-label="显示加载状态" onValueChange={next => setLoading(next === true)} />
        <span>显示加载状态</span>
      </MpSpace>
      <MpMention loading={loading} options={people} aria-label="团队联系人"
        placeholder="输入 @ 查找同事"
        value={message} onValueChange={setMessage} />
      <output aria-live="polite">{message}</output>
    </MpSpace>
  );
}
