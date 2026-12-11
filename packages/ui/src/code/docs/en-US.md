# Code

Pass source in `code`. By default `trim` removes leading and trailing whitespace. Set `wordWrap` to wrap long lines. The local `theme` overrides the provider theme. The component shows escaped source while highlighting is pending or unavailable. It renders the converter’s returned HTML directly, so provide a trusted converter that escapes source text.

```tsx
import { useState } from "react";
import type { Highlighter } from "@maple-design/ui-react/highlighter-provider";

const highlighter: Highlighter = {
  codeToHtml(source, { lang }) {
    const escaped = source.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const html = lang === "javascript" ? escaped.replace(/\bconst\b/g, "<mark>const</mark>") : escaped;
    return "<pre><code>" + html + "</code></pre>";
  },
};

export default function DeliverySnippet() {
  const [enabled, setEnabled] = useState(true);
  return (
    <MpHighlighterProvider tag="section" highlighter={enabled ? highlighter : undefined}>
      <MpSpace direction="column" size="sm">
        <MpCheckbox checked={enabled} onValueChange={value => setEnabled(value === true)}>Highlight keywords</MpCheckbox>
        <MpCode language="javascript" code={'const status = "<Delivered>";'} />
      </MpSpace>
    </MpHighlighterProvider>
  );
}
```

## Syntax highlighting, line wrapping and whitespace

To use Shiki, install `shiki` in your application and pass the highlighter to `HighlighterProvider`. Shiki is optional. The preview shows JavaScript and Python, inherited and local themes, and line wrapping. The plain text example lets you toggle `trim`. [Open the bilingual preview](#components/code)
