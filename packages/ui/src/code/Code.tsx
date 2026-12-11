"use client";
import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type HTMLAttributes,
} from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useHighlightOptions } from "../highlighter-provider/HighlighterProvider";
export type CodeInstance = HTMLDivElement;
export interface CodeProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "dangerouslySetInnerHTML"
> {
  code?: string;
  theme?: string;
  language?: string;
  wordWrap?: boolean;
  trim?: boolean;
}
export const codeProps = {
  code: { type: String, default: "" },
  language: String,
  theme: String,
  wordWrap: Boolean,
  trim: { type: Boolean, default: true },
} as const;
const Base = forwardRef<CodeInstance, CodeProps>(function Code(
  {
    code = "",
    theme,
    language = "",
    wordWrap = false,
    trim = true,
    className,
    dir = "ltr",
    ...attrs
  },
  ref,
) {
  const provider = useHighlightOptions();
  const highlighter = provider.highlighter,
    resolvedTheme = theme ?? provider.theme ?? "";
  const request = useMemo(
    () => ({
      highlighter,
      content: trim ? code.trim() : code,
      lang: language,
      theme: resolvedTheme,
    }),
    [highlighter, code, language, resolvedTheme, trim],
  );
  const [result, setResult] = useState<{
    request: typeof request;
    html: string;
  }>();
  useEffect(() => {
    if (!request.highlighter) return;
    let current = true;
    async function highlight() {
      try {
        const html = await request.highlighter!.codeToHtml(request.content, {
          lang: request.lang,
          theme: request.theme,
        });
        if (current) setResult({ request, html });
      } catch {
        // Plain source remains visible when a grammar or theme is unavailable.
      }
    }
    void highlight();
    return () => {
      current = false;
    };
  }, [request]);
  const classes = ["mp-code", wordWrap && "mp-code--word-wrap", className]
    .filter(Boolean)
    .join(" ");
  if (result?.request === request)
    return (
      <div
        {...attrs}
        ref={ref}
        dir={dir}
        className={classes}
        dangerouslySetInnerHTML={{ __html: result.html }}
      />
    );
  return (
    <div {...attrs} ref={ref} dir={dir} className={classes}>
      <pre>
        <code>{request.content}</code>
      </pre>
    </div>
  );
});
export const Code = withPropsDefaults<CodeProps, CodeInstance>(Base, codeProps);
