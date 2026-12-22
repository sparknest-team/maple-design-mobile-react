import { useState } from "react";

export default function FindStop() {
  const [history, setHistory] = useState(["Estuary", "Harbor"]);
  const [stop, setStop] = useState("");
  const [reading, setReading] = useState(false);
  return <>
    <MpCheckbox checked={reading} onValueChange={next => setReading(next === true)}>Reading mode</MpCheckbox>
    <MpForm readPretty emptyText="No stop selected">
      <MpSearch readPretty={reading ? undefined : false} renderLabel={() => <strong>Search stops</strong>} recentSearches={history} editMode="popup" clearable
        onSearch={result => {
          setHistory(result.recentSearches);
          setStop(result.modelValue ?? "");
        }}/>
      <output aria-label="Current stop">{stop}</output>
    </MpForm>
  </>;
}
