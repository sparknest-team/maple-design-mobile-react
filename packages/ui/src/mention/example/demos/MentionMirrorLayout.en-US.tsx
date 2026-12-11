import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function MentionMirrorLayout() {
  const [show, setShow] = useState(true);
  const [narrow, setNarrow] = useState(false);
  const [message, setMessage] = useState<string | null>("Handover is complete. The next shift should review the following.\n@");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" size={12}>
        <MpSpace wrap size={12}>
          <MpCheckbox checked={show} onValueChange={next => setShow(next === true)}>
            Show multiline field
          </MpCheckbox>
          <MpCheckbox checked={narrow} onValueChange={next => setNarrow(next === true)}>
            Narrow the field
          </MpCheckbox>
        </MpSpace>
        <div style={{ width: narrow ? 280 : 540, maxWidth: "100%" }}>
          {show && <MpMention type="textarea" options={people} aria-label="Handover log"
            value={message} onValueChange={setMessage} />}
        </div>
      </MpSpace>
    </MpLocaleProvider>
  );
}
