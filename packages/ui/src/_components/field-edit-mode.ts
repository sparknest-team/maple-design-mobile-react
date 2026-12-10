export const fieldEditModeProp = { type: String, default: undefined, validator: (mode: string) => ["direct", "popup"].includes(mode) } as const;
