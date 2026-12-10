import { useState } from "react";

const people = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

export default function PlainTeamMention() {
  const [message, setMessage] = useState<string | null>("");
  return (
    <div>
      <MpMention aria-label="值班交接" options={people}
        placeholder="输入 @ 查找同事"
        value={message} onValueChange={setMessage} />
      <output aria-live="polite">{message}</output>
    </div>
  );
}
