const variants = ["default", "outline", "tonal", "line"] as const;

export default function LoadingStates() {
  return <MpSpace wrap>
    {variants.flatMap(variant => [
      <MpSwitch key={variant + "-off"} variant={variant} loading aria-label={variant + " off"} />,
      <MpSwitch key={variant + "-on"} variant={variant} defaultValue={true} loading aria-label={variant + " on"} />,
    ])}
  </MpSpace>;
}
