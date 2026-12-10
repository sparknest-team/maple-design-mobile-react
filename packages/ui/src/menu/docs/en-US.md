# Menu

[API reference](./api.en-US.md)

A submenu follows the reading direction of its trigger. In RTL, press Left to enter the submenu and Right to return to its trigger. Changing direction while the menu is open updates both its placement and arrow keys. Home and End move the caret in an embedded text field.

Set an option’s `ripple` to `false` to suppress its press feedback. A disabled option clears an active ripple.

```tsx
import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <MpMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}>
      <button type="button">Export format</button>
    </MpMenu>
    <output>Selected format {format}</output>
  </section>;
}
```

Use `popupMaxHeight` to limit the height of the root and every submenu. `onKeyEscape` runs when Escape requests closing the root menu. If a submenu is open above the root, Escape closes that submenu first.
