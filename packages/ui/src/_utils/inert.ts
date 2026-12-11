import { version } from "react";

// React 18 serializes inert as a string attribute. React 19 uses a boolean.
export const inertAttribute: Record<string, string | boolean> = {
  inert: version.startsWith("18.") ? "" : true,
};
