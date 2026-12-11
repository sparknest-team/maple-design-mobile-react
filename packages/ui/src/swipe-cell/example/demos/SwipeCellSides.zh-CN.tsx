export default function SwipeCellSides() {
  return (
    <MpSwipeCell
      left={<MpButton status="primary" style={{ height: "100%", borderRadius: 0 }}>选择</MpButton>}
      right={<MpButton status="danger" style={{ height: "100%", borderRadius: 0 }}>删除</MpButton>}>
      <MpCell title="两侧均可滑动" border />
    </MpSwipeCell>
  );
}
