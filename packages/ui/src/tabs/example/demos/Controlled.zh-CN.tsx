import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function Controlled() {
  const [active, setActive] = useState<TabsName>("first");
  return (
    <>
      <MpTabs value={active} onValueChange={setActive}>
        <MpTabsNavs aria-label="步骤">
          <MpTabNav name="first" title="第一步" />
          <MpTabNav name="second" title="第二步" />
        </MpTabsNavs>
        <MpTabsItems>
          <MpTabItem name="first">填写信息</MpTabItem>
          <MpTabItem name="second">确认信息</MpTabItem>
        </MpTabsItems>
      </MpTabs>
      <MpButton onClick={() => setActive(prev => (prev === "first" ? "second" : "first"))}>
        切换到下一步
      </MpButton>
    </>
  );
}
