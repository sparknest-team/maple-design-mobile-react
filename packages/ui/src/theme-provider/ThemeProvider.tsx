"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { createContext, createElement, forwardRef, useContext, useMemo, type CSSProperties, type ForwardRefExoticComponent, type HTMLAttributes, type RefAttributes } from "react";

export type StyleVarName = `--mp-${string}` | `mp${Capitalize<string>}`;
type InternalStyleVarName = `--mp-internal-${string}` | `mpInternal${Capitalize<string>}`;
export type StyleVars = Record<StyleVarName, string> & Record<InternalStyleVarName, never>;
export type ThemeProviderMode = "light" | "dark";
export type ThemeProviderTheme = ThemeProviderMode | StyleVars;
export interface ThemeProviderProps extends HTMLAttributes<HTMLElement> {
  theme?: ThemeProviderTheme;
  styleVars?: StyleVars | null;
  tag?: string;
}
export type ThemeProviderDefaults = Omit<ThemeProviderProps, "styleVars"> & {
  styleVars?: StyleVars | null | (() => StyleVars | null);
};
export type ThemeProviderInstance = HTMLElement;
export const themeProviderProps = {
  theme: {type: [String, Object], default: undefined, validator: (value: unknown) =>
    value === "light" || value === "dark" || (value != null && typeof value === "object" && !Array.isArray(value))},
  styleVars: {type: Object, default: () => ({})}, tag: {type: String, default: "div"},
} as const;
interface ThemeScope {
  mode?: ThemeProviderMode;
  preset: Record<string, string>;
  overrides: Record<string, string>;
  vars: CSSProperties;
}
const ThemeContext = createContext<ThemeScope | null>(null);
function cssVars(values?: StyleVars | null) {
  const vars: Record<string, string> = {};
  for (const [name, value] of Object.entries(values ?? {})) {
    const key = name.startsWith("--") ? name : "--" + name.replace(/([A-Z])/g, "-$1").toLowerCase();
    vars[key] = value;
  }
  return vars;
}
export function useThemeScope() {
  const scope = useContext(ThemeContext);
  return scope ? {"data-mp-theme": scope.mode, style: scope.vars} : undefined;
}
const ThemeProviderControl = forwardRef<ThemeProviderInstance, ThemeProviderDefaults>(function ThemeProvider({
  theme, styleVars, tag = "div", className, style, children, ...attrs
}, ref) {
  const parent = useContext(ThemeContext);
  const local = useMemo(
    () => cssVars(typeof styleVars === "function" ? styleVars() : styleVars),
    [styleVars],
  );
  const scope = useMemo<ThemeScope>(() => {
    const preset = theme === undefined ? parent?.preset ?? {} : cssVars(typeof theme === "object" ? theme : null);
    const scheme = preset["--mp-color-scheme"];
    const mode = typeof theme === "string" ? theme :
      scheme === "light" || scheme === "dark" ? scheme : parent?.mode ?? (theme === undefined ? undefined : "light");
    const overrides = {...parent?.overrides, ...local};
    return {mode, preset, overrides, vars: {...preset, ...overrides} as CSSProperties};
  }, [theme, parent, local]);
  return <ThemeContext.Provider value={scope}>{createElement(tag, {
    ...attrs, ref, className: ["mp-theme-provider", className].filter(Boolean).join(" "),
    "data-mp-theme": theme === undefined ? undefined : scope.mode,
    style: {...(theme === undefined ? local : scope.vars), ...style},
  }, children)}</ThemeContext.Provider>;
});

export const ThemeProvider: ForwardRefExoticComponent<ThemeProviderProps & RefAttributes<ThemeProviderInstance>> & {
  setPropsDefaults(next: ThemeProviderDefaults): void;
} = withPropsDefaults<ThemeProviderDefaults, ThemeProviderInstance>(
  ThemeProviderControl, themeProviderProps,
);
