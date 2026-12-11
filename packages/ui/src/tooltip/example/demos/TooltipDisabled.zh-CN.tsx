export default function TooltipDisabled() {
  return (
    <>
      <MpTooltip content="Tooltip" disabled>
        <MpButton status="primary">禁用提示</MpButton>
      </MpTooltip>
      <div style={{ marginBottom: 100 }} />
    </>
  );
}
