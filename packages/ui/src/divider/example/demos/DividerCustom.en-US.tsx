export default function DividerCustom() {
  return (
    <MpDivider type="dashed" description="Slot takes priority">
      <span style={{ paddingInline: 8 }}>Custom content</span>
    </MpDivider>
  );
}
