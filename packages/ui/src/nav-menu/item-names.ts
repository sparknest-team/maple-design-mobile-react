import type { NavMenuKey } from "./types";

export function createNameRegistry() {
  const owners = new Map<NavMenuKey, string>();
  return (name: NavMenuKey, id: string) => {
    const previous = owners.get(name);
    if (previous !== undefined && previous !== id) {
      throw new Error(`NavMenu.Item duplicate name: ${name}`);
    }
    owners.set(name, id);
    return () => {
      if (owners.get(name) === id) owners.delete(name);
    };
  };
}
