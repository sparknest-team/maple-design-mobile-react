export declare function MapleResolver(options?: { importStyle?: boolean }): (
  identifier: string
) => { from: string; name: string; as: string; sideEffects?: string[] } | undefined;
