type Field = HTMLInputElement | HTMLTextAreaElement;

export function isMentionFieldFocused(field: Field | null | undefined): field is Field {
  const root = field?.getRootNode();
  return !!field && !!root && "activeElement" in root && root.activeElement === field;
}
