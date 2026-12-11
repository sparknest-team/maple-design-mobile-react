/// <reference lib="esnext.disposable" />

import { useState } from "react";
import type { HighlighterCore } from "shiki/core";
import type { Highlighter } from "@maple-design/ui-react/highlighter-provider";

let highlighter: Promise<HighlighterCore> | undefined;

async function loadHighlighter() {
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
    import("shiki/core"),
    import("shiki/engine/javascript"),
  ]);
  return createHighlighterCore({
    langs: [import("shiki/langs/javascript.mjs"), import("shiki/langs/python.mjs")],
    themes: [
      import("shiki/themes/vitesse-light.mjs"),
      import("shiki/themes/vitesse-dark.mjs"),
      import("shiki/themes/github-light.mjs"),
      import("shiki/themes/github-dark.mjs"),
    ],
    engine: createJavaScriptRegexEngine(),
  });
}

const codeToHtml: Highlighter["codeToHtml"] = async (code, options) => {
  highlighter ??= loadHighlighter().catch(error => {
    highlighter = undefined;
    throw error;
  });
  return (await highlighter).codeToHtml(code, options);
};

const shiki: Highlighter = { codeToHtml };

export default function ShikiThemeExample() {
  const [dark, setDark] = useState(false);
  const [wrap, setWrap] = useState(true);
  const snippet = 'console.log("包裹已到站"); console.log("请在营业时间内取件");';

  return (
    <MpHighlighterProvider tag="section" highlighter={shiki} theme={dark ? "vitesse-dark" : "vitesse-light"}
      aria-label="Shiki 主题与代码换行" style={{ maxWidth: 340, display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 8 }}>
      <MpCheckbox checked={dark} onValueChange={value => setDark(value === true)}>使用深色主题</MpCheckbox>
      <MpCheckbox checked={wrap} onValueChange={value => setWrap(value === true)}>长行自动换行</MpCheckbox>
      <MpCode aria-label="继承主题的 JavaScript" language="javascript" code={snippet} wordWrap={wrap} />
      <MpCode aria-label="继承主题的 Python" language="python" code={'print("包裹已到站")'} />
      <MpCode aria-label="局部主题覆盖" language="javascript" code="console.log(42)"
        theme={dark ? "github-dark" : "github-light"} />
    </MpHighlighterProvider>
  );
}
