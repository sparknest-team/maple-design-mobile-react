import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function Controlled() {
  const [active, setActive] = useState<TabsName>("first");
  return (
    <>
      <MpTabs value={active} onValueChange={setActive}>
        <MpTabsNavs aria-label="Step">
          <MpTabNav name="first" title="Step one" />
          <MpTabNav name="second" title="Step two" />
        </MpTabsNavs>
        <MpTabsItems>
          <MpTabItem name="first">Enter details</MpTabItem>
          <MpTabItem name="second">Confirm details</MpTabItem>
        </MpTabsItems>
      </MpTabs>
      <MpButton onClick={() => setActive(prev => (prev === "first" ? "second" : "first"))}>
        Next step
      </MpButton>
    </>
  );
}
