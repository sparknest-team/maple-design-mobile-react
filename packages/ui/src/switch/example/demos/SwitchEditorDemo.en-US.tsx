import { useState } from "react";
import type { SwitchValue } from "@maple-design/ui-react/switch";

export default function DeliveryEditor() {
  const [setting, setSetting] = useState<SwitchValue | null>(null);
  return (
    <section>
      <MpSwitch aria-label="Delivery updates" editMode="popup" clearable emptyValue={null}
        emptyText="Not set" checkedValue="Enabled" uncheckedValue="Disabled"
        value={setting} onValueChange={setSetting} />
      <p>Current setting</p>
      <MpSwitch readPretty aria-label="Current setting" emptyText="Not set" value={setting} />
    </section>
  );
}
