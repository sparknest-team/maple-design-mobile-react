import { useState } from "react";

const directory = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

export default function ReadMissingReviewer() {
  const [showArchived, setShowArchived] = useState(false);
  const options = showArchived
    ? [...directory, { value: "archived", label: "周妍" }]
    : directory;
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <MpPeopleSelect editMode="popup" aria-label="工单评审员" multiple
        options={options} value={["lin", "archived", "ada"]}
        fallbackOption={false} defaultText="人员不可用" />
      <MpButton onClick={() => setShowArchived(true)}>加载历史人员</MpButton>
    </div>
  );
}
