import { createContext } from "react";
import type { AvatarProps } from "./Avatar";
export const AvatarGroupContext = createContext<Pick<AvatarProps, "shape" | "size" | "autoFixFontSize"> | null>(null);
