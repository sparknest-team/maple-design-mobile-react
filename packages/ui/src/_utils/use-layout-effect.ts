import { useEffect, useLayoutEffect as useBrowserLayoutEffect } from "react";

// Only a DOM renderer can measure layout before paint. Neither effect runs during SSR.
export const useLayoutEffect = typeof document === "undefined" ? useEffect : useBrowserLayoutEffect;
