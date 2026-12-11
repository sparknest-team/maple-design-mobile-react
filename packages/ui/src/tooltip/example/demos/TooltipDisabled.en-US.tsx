export default function TooltipDisabled() {
  return (
    <>
      <MpTooltip content="Tooltip" disabled>
        <MpButton status="primary">Disabled hint</MpButton>
      </MpTooltip>
      <div style={{ marginBottom: 100 }} />
    </>
  );
}
