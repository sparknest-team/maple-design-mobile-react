import { useState } from "react";
const options = ["Cedar", "Maple", "Vue"];

export default function MatchingPolicy() {
  const [allowEmpty, setAllowEmpty] = useState(false);
  const [filter, setFilter] = useState(true);
  const [value, setValue] = useState<string | null>("");
  const shouldOpen = (text: string) => allowEmpty || text.length >= 2;
  return (
    <MpSpace direction="column" size="md">
      <MpCheckbox
        checked={allowEmpty}
        onChange={(next) => setAllowEmpty(Boolean(next))}
      >
        Allow opening with empty input
      </MpCheckbox>
      <MpCheckbox
        checked={filter}
        onChange={(next) => setFilter(Boolean(next))}
      >
        Filter suggestions by input
      </MpCheckbox>
      <MpAutoComplete
        value={value}
        onChange={setValue}
        options={options}
        filterOption={filter}
        shouldOpen={shouldOpen}
        placeholder="Type two characters to open by default"
        aria-label="Type two characters to open by default"
      />
      <p>
        Opening policy does not filter candidates. The menu remains closed when
        there are no matches.
      </p>
    </MpSpace>
  );
}
