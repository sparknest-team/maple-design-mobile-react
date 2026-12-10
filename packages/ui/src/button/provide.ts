import { createContext } from "react";
import type { ButtonGroupProps } from "./group-props";
export const ButtonGroupContext = createContext<ButtonGroupProps | null>(null);
