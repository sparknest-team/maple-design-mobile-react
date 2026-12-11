export default function LinkUnderlineModes() {
  return (
    <MpSpace size="sm">
      <MpLink status="primary" underline="always">
        Always
      </MpLink>
      <MpLink status="primary" underline="hover">
        On hover
      </MpLink>
      <MpLink status="primary" underline="none">
        None
      </MpLink>
    </MpSpace>
  );
}
