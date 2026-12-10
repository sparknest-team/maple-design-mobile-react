import { useState } from "react";
import type { TabsName } from "@maple-design/ui-react/tabs";

export default function Scrollable() {
  const [value, setValue] = useState<TabsName>("overview");
  const [allowSwipe, setAllowSwipe] = useState(true);
  const stages = [
    ["overview", "Overview", "The order is confirmed."],
    ["archived", "Archived", "This record has been archived."],
    ["tracking", "Tracking", "The parcel has left the warehouse."],
    ["route", "Delivery route", "The parcel is in transit."],
    ["arrival", "Estimated arrival", "Delivery is expected tomorrow afternoon."],
    ["return", "Return policy", "You can request a return after delivery."],
  ];
  return (
    <section>
      <label><input type="checkbox" checked={allowSwipe} onChange={event => setAllowSwipe(event.currentTarget.checked)} /> Allow panel swiping</label>
      <MpTabs value={value} onChange={setValue} swipeable scrollButtons={false} scrollPosition="center"
        style={{ width: 300, maxWidth: "100%" }}>
        <MpTabs.TabsNavs aria-label="Delivery progress">
          {stages.map(([name, title]) => <MpTabs.TabNav key={name} name={name} title={title} disabled={name === "archived"} />)}
        </MpTabs.TabsNavs>
        <MpTabs.TabsItems onTouchStart={event => { if (!allowSwipe) event.preventDefault(); }}>
          {stages.map(([name, , text]) => <MpTabs.TabItem key={name} name={name}>{text}</MpTabs.TabItem>)}
        </MpTabs.TabsItems>
      </MpTabs>
    </section>
  );
}
