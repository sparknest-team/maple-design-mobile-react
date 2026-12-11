import { MenuPresentation } from "./MenuPresentation";
export type { CascaderMenuPresentationProps, CascaderTriggerOptions } from "./MenuPresentation";

export const presentations = {
  inline: { component: MenuPresentation, deferred: (_multiple: boolean) => false },
} as const;
