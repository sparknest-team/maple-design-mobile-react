import { createContext } from "react";

export const FieldEditorOutlets = createContext<{
  actions: HTMLDivElement | null;
  feedback: HTMLDivElement | null;
} | undefined>(undefined);
