import { useState } from "react";
import type { PeopleSelectValue } from "@maple-design/ui-react/people-select";

const directory = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

export default function ChooseReviewers() {
  const [assignee, setAssignee] = useState<PeopleSelectValue>("lin");
  const [reviewers, setReviewers] = useState<PeopleSelectValue>(["ada"]);
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <MpPeopleSelect aria-label="负责人" options={directory} clearable
        value={assignee} onValueChange={setAssignee} />
      <MpPeopleSelect aria-label="评审员" options={directory} multiple clearable
        value={reviewers} onValueChange={setReviewers} />
      <div aria-live="polite">
        已选评审员: <MpPeopleSelect isLabel multiple value={reviewers} options={directory}
          emptyText="暂无评审员" />
      </div>
    </div>
  );
}
