export default function TooltipOffset() {
  return (
    <MpTooltip content="Tooltip" popupTranslate={[64, -10]}>
      <MpButton status="primary">偏移量</MpButton>
    </MpTooltip>
  );
}
