export default function DemoTextareaStatus() {
  return (
    <>
      <MpSpace direction="column" size={[16, 0]}>
        <MpTextarea value="Readonly" readOnly rows={3} />
        <MpTextarea value="Disabled" disabled rows={3} />
      </MpSpace>
      <div style={{ height: 40 }} />
    </>
  );
}
