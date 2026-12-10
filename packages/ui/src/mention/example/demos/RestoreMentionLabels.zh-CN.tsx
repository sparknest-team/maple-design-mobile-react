import { useState } from "react";

const people = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];
const saved = "@[lin] @[ada]";

export default function RestoreMentionLabels() {
  const [revision, setRevision] = useState(0);
  const [names, setNames] = useState<typeof people>([]);
  const [loading, setLoading] = useState(false);
  function restore() {
    setNames([]);
    setLoading(true);
    setRevision(current => current + 1);
    window.setTimeout(() => {
      setNames(people);
      setLoading(false);
    }, 550);
  }
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <MpButton disabled={loading} onClick={restore}>恢复已保存留言</MpButton>
      <MpMention key={revision} atomic readPretty value={saved}
        fallbackOption={id => names.find(person => person.value === id)}
        aria-label="恢复的交接留言" />
      <output aria-live="polite">{loading ? "加载人员姓名中" : saved}</output>
    </div>
  );
}
