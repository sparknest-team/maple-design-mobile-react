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
