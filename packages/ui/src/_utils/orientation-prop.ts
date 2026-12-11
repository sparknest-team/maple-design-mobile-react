export const orientationProp = {
  type: String,
  default: "horizontal",
  validator: (value: unknown) => value === "horizontal" || value === "vertical",
} as const;
