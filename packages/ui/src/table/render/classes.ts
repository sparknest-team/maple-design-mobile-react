import type { TableColumnData } from "../types";
export function classes(...items: (TableColumnData["cellClass"] | false)[]) {
  return items
    .flat(2)
    .flatMap((item) =>
      typeof item === "string"
        ? [item]
        : item
          ? Object.keys(item).filter((k) => item[k])
          : [],
    )
    .join(" ");
}
