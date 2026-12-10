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
  const snippet = 'console.log("Package ready"); console.log("Collect during opening hours");';

  return (
    <MpHighlighterProvider tag="section" highlighter={shiki} theme={dark ? "vitesse-dark" : "vitesse-light"}
      aria-label="Shiki themes and line wrapping" style={{ maxWidth: 340, display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 8 }}>
      <MpCheckbox checked={dark} onValueChange={value => setDark(value === true)}>Use dark themes</MpCheckbox>
      <MpCheckbox checked={wrap} onValueChange={value => setWrap(value === true)}>Wrap long lines</MpCheckbox>
      <MpCode aria-label="JavaScript with inherited theme" language="javascript" code={snippet} wordWrap={wrap} />
      <MpCode aria-label="Python with inherited theme" language="python" code={'print("Package ready")'} />
      <MpCode aria-label="Local theme override" language="javascript" code="console.log(42)"
        theme={dark ? "github-dark" : "github-light"} />
    </MpHighlighterProvider>
  );
}
