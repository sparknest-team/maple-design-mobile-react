import AutoImport from "unplugin-auto-import/vite";
import { createStandaloneDemoSource } from "@sparknest/ui-doc-preview-react/vite";
import { MapleResolver } from "../../resolver/index.cjs";

function publicExportName(from: string, name: string) {
  if (!name.startsWith("_") || !name.endsWith("Component")) return name;
  if (from.endsWith("/message")) return "MessageComponent";
  return name.slice(1, -9);
}

function publicMapleResolver() {
  const resolve = MapleResolver();
  return (identifier: string) => {
    const resolved = resolve(identifier);
    if (!resolved) return resolved;
    return { ...resolved, name: publicExportName(resolved.from, resolved.name) };
  };
}

export const standaloneSource = createStandaloneDemoSource(() => AutoImport({
  resolvers: [publicMapleResolver()], injectAtEnd: false, dts: false,
}));
