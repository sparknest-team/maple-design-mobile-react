export default function LinkUnderlineModes() {
  return (
    <MpSpace size="sm">
      <MpLink status="primary" underline="always">
        始终显示
      </MpLink>
      <MpLink status="primary" underline="hover">
        悬停显示
      </MpLink>
      <MpLink status="primary" underline="none">
        不显示
      </MpLink>
    </MpSpace>
  );
}
