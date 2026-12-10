import { useState } from "react";
import type { PeopleSelectAction } from "@maple-design/ui-react/people-select";

const directory = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

export default function ReviewContactActions() {
  const [offline, setOffline] = useState(false);
  const [status, setStatus] = useState("");
  const notify: PeopleSelectAction = async person => {
    await new Promise<void>(resolve => window.setTimeout(resolve, 450));
    if (offline) throw new Error("通讯服务离线");
    setStatus("已接通: " + person.label);
  };
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={offline} onValueChange={next => setOffline(next === true)}>
        模拟通讯服务离线
      </MpCheckbox>
      <MpPeopleSelect isLabel multiple value={["lin", "ada"]} options={directory} showPhone showChat
        call={notify} chat={notify}
        onActionError={(_, action) => setStatus(action === "call" ? "通话失败" : "消息发送失败")} />
      <MpPeopleSelect isLabel value="bob" fallbackOption={id => directory.find(person => person.value === id) ?? { value: id, label: id }}
        renderActions={({ person, disabled }) => (
          <MpButton size="xs" disabled={disabled} onClick={() => setStatus("已记录: " + person.label)}>
            记录联系人
          </MpButton>
        )} />
      <output aria-live="polite">{status}</output>
    </MpSpace>
  );
}
