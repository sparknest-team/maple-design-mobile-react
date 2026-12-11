export default function SwipeCellSides() {
  return (
    <MpSwipeCell
      left={<MpButton status="primary" style={{ height: "100%", borderRadius: 0 }}>Select</MpButton>}
      right={<MpButton status="danger" style={{ height: "100%", borderRadius: 0 }}>Remove</MpButton>}>
      <MpCell title="Swipe on either side" border />
    </MpSwipeCell>
  );
}
