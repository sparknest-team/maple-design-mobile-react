export default function DemoTextareaStatus() {
  return (
    <>
      <MpSpace direction="column" size={[16, 0]}>
        <MpTextarea value="只读状态" readOnly rows={3} />
        <MpTextarea value="禁用状态" disabled rows={3} />
      </MpSpace>
      <div style={{ height: 40 }} />
    </>
  );
}
