import { Children, Fragment, isValidElement, type ReactNode } from "react";

export function hasContent(nodes: ReactNode, options?: { preserveEmptyText?: boolean }): boolean {
  return Children.toArray(nodes).some(node => {
    if (typeof node === "string") return options?.preserveEmptyText || node.trim().length > 0;
    if (isValidElement<{ children?: ReactNode }>(node) && node.type === Fragment) {
      return hasContent(node.props.children, options);
    }
    return true;
  });
}
