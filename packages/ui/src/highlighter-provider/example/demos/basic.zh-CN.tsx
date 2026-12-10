import { useMemo, useState } from "react";
import type { Highlighter } from "@maple-design/ui-react/highlighter-provider";

export default function HighlighterProviderBasic() {
  const [custom, setCustom] = useState(false);
  const highlighter = useMemo<Highlighter>(() => {
    const prefix = custom ? "Custom: " : "";
    return {
      async codeToHtml(code) {
        const escaped = code.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
        return "<pre><code>" + prefix + escaped + "</code></pre>";
      },
    };
  }, [custom]);

  return (
    <>
      <MpCheckbox checked={custom} onValueChange={value => setCustom(value === true)}>
        自定义着色器
      </MpCheckbox>
      <MpHighlighterProvider highlighter={highlighter} theme="local">
        <MpCode code="const message = 'Hello Maple'" language="typescript" />
      </MpHighlighterProvider>
    </>
  );
}
