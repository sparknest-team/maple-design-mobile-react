import { useState } from "react";
import type { PeopleSelectOptionsLoader, PeopleSelectValue } from "@maple-design/ui-react/people-select";

const directory = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

const findPeople: PeopleSelectOptionsLoader = (query, { signal }) => {
  signal.throwIfAborted();
  const match = query.trim().toLowerCase();
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve(directory.filter(person =>
        person.value.includes(match) || person.label.toLowerCase().includes(match)
      ));
    }, match ? 320 : 150);
    function abort() {
      window.clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener("abort", abort, { once: true });
  });
};

export default function ConfirmDirectoryReviewers() {
  const [reviewers, setReviewers] = useState<PeopleSelectValue>(["lin"]);
  return (
    <div>
      <MpPeopleSelect editMode="popup" aria-label="设置评审员" options={findPeople}
        value={reviewers} onValueChange={setReviewers} multiple clearable searchDelay={140} />
      <div aria-live="polite" style={{ marginTop: 8 }}>
        已提交: <MpPeopleSelect isLabel multiple value={reviewers} options={directory}
          emptyText="暂无评审员" />
      </div>
    </div>
  );
}
