import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const topics = [
  { value: "review", label: "Review" },
  { value: "release", label: "Release" },
];

export default function MentionWithPrefixes() {
  const [message, setMessage] = useState<string | null>("");
  const [prefix, setPrefix] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpMention atomic prefix={["@", "##"]} options={topics} aria-label="Release note"
          placeholder="Use @ or ## to find a suggestion"
          onSearch={(_, trigger) => setPrefix(trigger)} value={message} onValueChange={setMessage} />
        <output aria-live="polite">{prefix && `Current prefix: ${prefix} · ${message ?? ""}`}</output>
      </div>
    </MpLocaleProvider>
  );
}
