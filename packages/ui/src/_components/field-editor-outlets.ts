import { createContext } from "react";

export const FieldEditorOutlets = createContext<{
  header: HTMLDivElement | null;
  actions: HTMLDivElement | null;
  feedback: HTMLDivElement | null;
} | undefined>(undefined);
