export default function FileMenuFooter() {
  return (
    <MpMenu
      content={
        <>
          <MpMenuOption label="Option 1" />
          <MpMenuOption label="Option 2" />
        </>
      }
      footer={<div style={{ padding: "8px 12px" }}>Custom footer</div>}
    >
      <MpButton>Footer</MpButton>
    </MpMenu>
  );
}
