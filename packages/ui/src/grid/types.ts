export type Breakpoint = "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
export type ResponsiveValue = Partial<Record<Breakpoint, number>>;
export interface GridItemData {
  span: number;
  offset: number;
  suffix?: boolean;
}
