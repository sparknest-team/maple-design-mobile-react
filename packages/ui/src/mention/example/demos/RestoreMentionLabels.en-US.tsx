import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];
const saved = "@[lin] @[ada]";

export default function RestoreMentionLabels() {
  const [revision, setRevision] = useState(0);
  const [names, setNames] = useState<typeof people>([]);
  const [loading, setLoading] = useState(false);
  function restore() {
    setNames([]);
    setLoading(true);
    setRevision(current => current + 1);
    window.setTimeout(() => {
      setNames(people);
      setLoading(false);
    }, 550);
  }
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8 }}>
        <MpButton disabled={loading} onClick={restore}>Restore saved note</MpButton>
        <MpMention key={revision} atomic readPretty value={saved}
          fallbackOption={id => names.find(person => person.value === id)}
          aria-label="Restored handover note" />
        <output aria-live="polite">{loading ? "Loading names" : saved}</output>
      </div>
    </MpLocaleProvider>
  );
}
