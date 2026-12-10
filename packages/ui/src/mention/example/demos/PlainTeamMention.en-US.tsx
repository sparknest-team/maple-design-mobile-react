import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function PlainTeamMention() {
  const [message, setMessage] = useState<string | null>("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpMention aria-label="Shift handover" options={people}
          placeholder="Type @ to find a teammate"
          value={message} onValueChange={setMessage} />
        <output aria-live="polite">{message}</output>
      </div>
    </MpLocaleProvider>
  );
}
