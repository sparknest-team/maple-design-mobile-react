# Search

Use editMode="popup" to search for a stop in a popup. On submission, read modelValue and recentSearches from the onSearch result to update the selected stop and the history.

```tsx
import { useState } from "react";

export default function FindStop() {
  const [history, setHistory] = useState(["Estuary", "Harbor"]);
  const [stop, setStop] = useState("");
  const [reading, setReading] = useState(false);
  return <MpForm readPretty emptyText="No stop selected">
    <label><input type="checkbox" checked={reading} onChange={event => setReading(event.target.checked)}/> Reading mode</label>
    <MpSearch readPretty={reading ? undefined : false} renderLabel={() => <strong>Search stops</strong>} recentSearches={history} editMode="popup" clearable
      onSearch={result => {
        setHistory(result.recentSearches);
        setStop(result.modelValue ?? "");
      }}/>
    <output aria-label="Current stop">{stop}</output>
  </MpForm>;
}
```

Use `renderLabel` for a custom label linked to the keyword input, including in the history popup. Use `SearchEmits` for event handlers, `SearchSlots` for custom content, and `SearchExpose` for the focus and blur methods.

Set `loading` while waiting for results to prevent another submission and close the search history. Users can still edit or clear the keyword. The next search uses the value accepted by the parent.

Hiding a search inside React’s `Activity` cancels pending submissions. When shown again, the field keeps its keyword and the history stays closed. Focus the input again to reopen it.

Use `buttonProps={{ htmlType: "submit", form: "results" }}` to submit the associated form. For a link, pass `component: "a"` and `href`. Calling `event.preventDefault()` in the button’s `onClick` cancels the default action and the search.

Use `onInput(text, event)` for live input, `onValueChange(value)` to accept the keyword, and `onChange(value, event)` for a committed edit. Cancel clears and commits once. In read mode, `renderRead({ value, text })` receives the accepted keyword, including `null` and its empty text representation.

[API reference](api.en-US.md)
