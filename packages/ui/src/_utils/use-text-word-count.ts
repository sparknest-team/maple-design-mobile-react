import { useMemo } from "react";

export function useTextWordCount(enabled: boolean, text: string, wordLength?: (text: string) => number) {
  return useMemo(() => enabled ? (wordLength?.(text) ?? text.length) : 0, [enabled, text, wordLength]);
}
