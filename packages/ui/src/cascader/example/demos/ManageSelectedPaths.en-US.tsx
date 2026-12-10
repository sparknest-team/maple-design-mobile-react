import { useRef, useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";
import { enUS } from "@maple-design/ui-react/locale";

const regions = [{
  value: "coast",
  label: "Coast",
  children: [
    { value: "harbor", label: "Harbor" },
    { value: "quay", label: "Quay closed", disabled: true },
  ],
}];

export default function ManageSelectedPaths() {
  const [value, setValue] = useState<CascaderModel | null | undefined>([["coast", "harbor"], ["coast", "quay"]]);
  const attempts = useRef(0);

  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <MpCascader aria-label="Delivery sites" options={regions} editMode="popup" multiple pathMode clearable
      value={value} onValueChange={setValue} beforeCommit={async () => {
        attempts.current += 1;
        if (attempts.current === 1) throw new Error("Could not save. Try again.");
        return true;
      }} />
    <output aria-label="Saved paths">{JSON.stringify(value)}</output>
  </MpLocaleProvider>;
}
