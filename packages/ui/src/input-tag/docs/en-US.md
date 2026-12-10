# Delivery cities

Type part of a city name and press Enter to select it. Enter a new name to add a city of your own.

```tsx
import { useState } from "react";
import { type InputTagValue } from "@maple-design/ui-react/input-tag";

export default function DeliveryCities() {
  const [cities, setCities] = useState<InputTagValue>(["Shanghai"]);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(false);
  return (
    <div>
      <label>
        <input type="checkbox" checked={dialog} onChange={event => setDialog(event.target.checked)} />
        Edit in a dialog
      </label>
      <MpInputTag aria-label="Delivery cities" placeholder="Search or add a city" hint={false}
        editMode={dialog ? "popup" : "direct"} value={cities} onValueChange={setCities}
        inputValue={query} onInputValueChange={setQuery} clearable uniqueValue
        options={[{ isGroup: true, label: "East China", options: ["Shanghai", "Hangzhou", "Suzhou"] }]} />
      <button type="button" onMouseDown={event => event.preventDefault()} onClick={() => setQuery("Hangzhou")}>
        Search for Hangzhou
      </button>
    </div>
  );
}
```

## Search and selection

Pass an array to filter candidates by label. For remote search, pass an `options(query, { signal })` function that returns the candidates. Pass the signal to `fetch` to cancel an obsolete request when the query changes or the list closes. Use `onLoadError(error)` to handle a failed request.

Selecting a candidate calls `onSelect(value, option)`. For an object candidate, `option.raw` retains the original object. The zero-based `option.index` is its position among distinct values in the current source, with groups traversed in order. Filtering preserves this index. For remote search, the source is the array returned for that query.

When using an IME, confirm the candidate text before pressing Enter to add the tag. If the parent replaces `inputValue` or makes the field read-only or disabled during composition, the field discards that draft and displays the current input value.

Use `onValueChange(value)` to update the controlled field. It runs before `onChange(value, event)`. In the dialog editor, the value callbacks run when the draft is confirmed.

Click a tag label or the field background to focus the input and continue typing. The tag close button and custom buttons keep their own actions.

Escape dismisses the list for the current query. While the input retains focus, changing the controlled `inputValue` opens the results for the new query.

The candidate menu follows the input when the page or a surrounding scroll container moves.

- [Paste a link and load its title](../example/demos/LinkTitle.en-US.tsx)
- [Restore saved member names asynchronously](../example/demos/AsyncFallbackRestore.en-US.tsx)

[API reference](api.en-US.md)
