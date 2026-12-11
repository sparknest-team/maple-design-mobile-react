import { createContext } from "react";
export const RangeEndpointContext = createContext<{index: number; setIndex(index: number): void} | null>(null);
