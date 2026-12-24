export default function DisabledMenuActions() {
  return (
    <MpSpace wrap>
      <MpMenu disabled content={<MpMenuOption label="Option 1" />}>
        <MpButton disabled>Disabled menu</MpButton>
      </MpMenu>

      <MpMenu
        content={
          <>
            <MpMenuOption label="Available options" />
            <MpMenuOption label="Disabled item" disabled />
            <MpMenuOption label="Another available option" />
          </>
        }
      >
        <MpButton>Disabled option</MpButton>
      </MpMenu>
    </MpSpace>
  );
}
