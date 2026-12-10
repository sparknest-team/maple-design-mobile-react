# Empty state

```tsx
import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function SavedItems() {
  const [saved, setSaved] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      {saved ? (
        <p>Reading list <button type="button" onClick={() => setSaved(false)}>Remove</button></p>
      ) : (
        <MpEmpty imageSize="sm" extra={<button type="button" onClick={() => setSaved(true)}>Create list</button>} />
      )}
    </MpLocaleProvider>
  );
}
```

## Default props

The package root and empty entry export `emptyProps`. Use `Empty.setPropsDefaults({ imageSize: 32 })` for a default image size of 32px. Individual instances can override `imageSize` or hide the image with `showIcon={false}`.

## Content and image options

| Prop | Behavior |
| --- | --- |
| `description`, `children` | Children supply custom description content. An empty or omitted description uses the active locale’s empty-state text. |
| `image`, `imageUrl`, `alt` | A custom image node takes precedence over the URL. The URL renders an image with the supplied alternative text. The built-in illustration is decorative. |
| `imageSize` | Accepts `xs`, `sm`, `md` (default), `lg`, `xl`, a number in pixels, or a CSS length such as `3rem`. |
| `showIcon`, `showDescription` | Both default to true. Each controls its own region. |
| `extra` | Renders below the description and stays visible when either region is hidden. |
