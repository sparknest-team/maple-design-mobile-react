/// <reference lib="esnext.disposable" />

import type { HighlighterCore } from "shiki/core";
import type { Highlighter } from "@maple-design/ui-react/highlighter-provider";

let highlighter: Promise<HighlighterCore> | undefined;

async function loadHighlighter() {
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
    import("shiki/core"),
    import("shiki/engine/javascript"),
  ]);
  return createHighlighterCore({
    langs: [import("shiki/langs/javascript.mjs")],
    themes: [
      import("shiki/themes/vitesse-light.mjs"),
      import("shiki/themes/vitesse-dark.mjs"),
    ],
    engine: createJavaScriptRegexEngine(),
  });
}

const codeToHtml: Highlighter["codeToHtml"] = async (code, options) => {
  highlighter ??= loadHighlighter().catch(error => {
    highlighter = undefined;
    throw error;
  });
  return (await highlighter).codeToHtml(code, {
    lang: options.lang,
    themes: { light: options.theme + "-light", dark: options.theme + "-dark" },
    defaultColor: "light-dark()",
  });
};

const shiki: Highlighter = { codeToHtml };

export default function CodeWordWrap() {
  return (
    <MpHighlighterProvider highlighter={shiki} theme="vitesse" style={{ colorScheme: "var(--mp-color-scheme, light)" }}>
      <MpCode code="console.log('Hello Maple UI');console.log('Hello Maple UI');" language="javascript" wordWrap />
    </MpHighlighterProvider>
  );
}
