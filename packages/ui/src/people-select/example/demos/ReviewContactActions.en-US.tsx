import { useState } from "react";
import type { PeopleSelectAction } from "@maple-design/ui-react/people-select";
import { enUS } from "@maple-design/ui-react/locale";

const directory = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function ReviewContactActions() {
  const [offline, setOffline] = useState(false);
  const [status, setStatus] = useState("");
  const notify: PeopleSelectAction = async person => {
    await new Promise<void>(resolve => window.setTimeout(resolve, 450));
    if (offline) throw new Error("Messaging service unavailable");
    setStatus("Connected: " + person.label);
  };
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" size={12}>
        <MpCheckbox checked={offline} onValueChange={next => setOffline(next === true)}>
          Simulate messaging outage
        </MpCheckbox>
        <MpPeopleSelect isLabel multiple value={["lin", "ada"]} options={directory} showPhone showChat
          call={notify} chat={notify}
          onActionError={(_, action) => setStatus(action === "call" ? "Call failed" : "Message failed")} />
        <MpPeopleSelect isLabel value="bob" fallbackOption={id => directory.find(person => person.value === id) ?? { value: id, label: id }}
          renderActions={({ person, disabled }) => (
            <MpButton size="xs" disabled={disabled} onClick={() => setStatus("Logged: " + person.label)}>
              Log contact
            </MpButton>
          )} />
        <output aria-live="polite">{status}</output>
      </MpSpace>
    </MpLocaleProvider>
  );
}
