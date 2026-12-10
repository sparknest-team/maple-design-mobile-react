import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const routes = [
  { value: "north", label: "北区" },
  { value: "south", label: "南区" },
];

export default function PickupRouteDraft() {
  const [attempts, setAttempts] = useState(0);
  const [savedPaths, setSavedPaths] = useState<CascaderModel | null | undefined>([["north"]]);
  return (
    <section>
      <MpCascader editMode="popup" multiple pathMode aria-label="取件路线"
        options={routes} value={savedPaths} onValueChange={setSavedPaths}
        beforeCommit={() => {
          setAttempts(count => count + 1);
          return true;
        }} />
      <p>保存次数 <output aria-label="保存次数">{attempts}</output></p>
      <p>已保存路径 <output aria-label="已保存路径">{JSON.stringify(savedPaths)}</output></p>
    </section>
  );
}
