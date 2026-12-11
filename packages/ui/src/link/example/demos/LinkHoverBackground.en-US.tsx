export default function LinkHoverBackground() {
  return (
    <MpSpace size="sm">
      <MpLink hoverable href="#link">
        Hover background
      </MpLink>
      <MpLink href="#link">Tab key focus</MpLink>
    </MpSpace>
  );
}
