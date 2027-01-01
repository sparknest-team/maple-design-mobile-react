import { useEffect, useRef } from "react";
import { isDevelopment } from "./development";

export interface ControlledWarningOptions {
  component: string;
  controlled: boolean;
  hasOnChange: boolean;
  interactive?: boolean;
  propName?: string;
}

export function useControlledWarning({
  component,
  controlled,
  hasOnChange,
  interactive = true,
  propName = "value",
}: ControlledWarningOptions): void {
  const warnedRef = useRef(false);
  useEffect(() => {
    if (!isDevelopment || warnedRef.current) return;
    if (controlled && !hasOnChange && interactive) {
      warnedRef.current = true;
      console.warn(
        `[${component}] Provided a controlled \`${propName}\` prop without an \`onChange\` handler. Pass \`onChange\` to update the controlled state, or set \`readOnly\`, \`disabled\`, or \`readPretty\` if the control is non-interactive.`,
      );
    }
  }, [component, controlled, hasOnChange, interactive, propName]);
}
