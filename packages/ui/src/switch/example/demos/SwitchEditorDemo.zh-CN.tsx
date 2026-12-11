import { useState } from "react";
import type { SwitchValue } from "@maple-design/ui-react/switch";

export default function DeliveryEditor() {
  const [setting, setSetting] = useState<SwitchValue | null>(null);
  return (
    <section>
      <MpSwitch aria-label="配送通知" editMode="popup" clearable emptyValue={null}
        emptyText="未设置" checkedValue="已开启" uncheckedValue="已关闭"
        value={setting} onValueChange={setSetting} />
      <p>当前设置</p>
      <MpSwitch readPretty aria-label="当前设置" emptyText="未设置" value={setting} />
    </section>
  );
}
