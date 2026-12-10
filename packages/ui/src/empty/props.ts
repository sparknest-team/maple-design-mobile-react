export const emptyProps = {
  description: String,
  imageUrl: String,
  alt: { type: String, default: "" },
  imageSize: { type: [String, Number], default: "md" },
  showIcon: { type: Boolean, default: true },
  showDescription: { type: Boolean, default: true },
} as const;
