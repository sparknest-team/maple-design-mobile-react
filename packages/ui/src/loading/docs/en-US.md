# Loading state

```tsx
import { useState } from "react";
import { type LoadingProps } from "@maple-design/ui-react/loading";

export default function ListPreview() {
  const [busy, setBusy] = useState(false);
  const [type, setType] = useState<NonNullable<LoadingProps["type"]>>("wave");
  return (
    <section>
      <MpSelect aria-label="Animation" value={type} onChange={value => setType(value as NonNullable<LoadingProps["type"]>)}>
        <MpOption value="circle">Circle</MpOption>
        <MpOption value="wave">Wave</MpOption>
        <MpOption value="cube">Cube</MpOption>
        <MpOption value="rect">Bars</MpOption>
        <MpOption value="disappear">Dots</MpOption>
      </MpSelect>
      <MpButton htmlType="button" aria-pressed={busy} onClick={() => setBusy(!busy)}>Preview loading</MpButton>
      <MpLoading loading={busy} type={type} tip="Updating list">
        <ul><li>Reading list</li><li>Bookmarks</li></ul>
      </MpLoading>
    </section>
  );
}
```

## Overlay on an existing element

```tsx
import { useState } from "react";
import { LoadingOverlay, type LoadingDirectiveOptions } from "@maple-design/ui-react/loading";
import "@maple-design/ui-react/loading/style";

export default function ArticlePreview() {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [busy, setBusy] = useState(false);
  const overlay: LoadingDirectiveOptions = { loading: busy, tip: "Refreshing preview" };
  return (
    <section>
      <MpButton htmlType="button" aria-pressed={busy} onClick={() => setBusy(!busy)}>Preview overlay</MpButton>
      <article ref={setHost}>
        <h3>Article preview</h3>
        <p>Your draft stays visible while the preview refreshes.</p>
      </article>
      <LoadingOverlay host={host} {...overlay} />
    </section>
  );
}
```

## Default props

The package root and loading entry export `loadingProps`. The default animation is circle at size md. Use `Loading.setPropsDefaults({ type: "wave" })` to change the default animation. When wrapping content, `loading={false}` hides the indicator and tip while keeping the content visible.
