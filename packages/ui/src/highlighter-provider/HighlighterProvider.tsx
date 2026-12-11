"use client";
import {
  createContext,
  createElement,
  forwardRef,
  useContext,
  useMemo,
  type HTMLAttributes,
} from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";

export interface CodeToHtmlOptions {
  lang: string;
  theme: string;
}
export interface Highlighter {
  codeToHtml: (
    code: string,
    options: CodeToHtmlOptions,
  ) => string | Promise<string>;
}
interface HighlightOptions {
  highlighter?: Highlighter;
  theme?: string;
}
export interface HighlighterProviderProps
  extends HTMLAttributes<HTMLElement>, HighlightOptions {
  tag?: string;
}
export type HighlighterProviderInstance = HTMLElement;
export const highlighterProviderProps = {
  highlighter: Object,
  theme: String,
  tag: { type: String, default: "div" },
} as const;
const HighlightContext = createContext<HighlightOptions>({});
export function useHighlightOptions() {
  return useContext(HighlightContext);
}
const Provider = forwardRef<HTMLElement, HighlighterProviderProps>(
  function HighlighterProvider(
    { tag = "div", theme, highlighter, className, children, ...attrs },
    ref,
  ) {
    const options = useMemo(
      () => ({ highlighter, theme }),
      [highlighter, theme],
    );
    return (
      <HighlightContext.Provider value={options}>
        {createElement(
          tag,
          {
            ...attrs,
            ref,
            className: ["mp-highlighter-provider", className]
              .filter(Boolean)
              .join(" "),
          },
          children,
        )}
      </HighlightContext.Provider>
    );
  },
);
export const HighlighterProvider = withPropsDefaults<
  HighlighterProviderProps,
  HTMLElement
>(Provider, highlighterProviderProps);
