import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function MentionManualLoading() {
  const [message, setMessage] = useState<string | null>("");
  const [loading, setLoading] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" size={12}>
        <MpSpace align="center" size={8}>
          <MpSwitch value={loading} aria-label="Show loading state" onValueChange={next => setLoading(next === true)} />
          <span>Show loading state</span>
        </MpSpace>
        <MpMention loading={loading} options={people} aria-label="Team contact"
          placeholder="Type @ to find a teammate"
          value={message} onValueChange={setMessage} />
        <output aria-live="polite">{message}</output>
      </MpSpace>
    </MpLocaleProvider>
  );
}
