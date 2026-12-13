const variants = ["default", "outline", "tonal", "line"] as const;

export default function CustomIcon() {
  return <MpSpace wrap>
    {variants.map(variant => <MpSwitch key={variant} variant={variant} aria-label={variant}
      checkedIcon="✓" uncheckedIcon="×" />)}
  </MpSpace>;
}
