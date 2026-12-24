export default function ChooseMenuTrigger() {
  return (
    <MpSpace wrap>
      <MpMenu
        trigger="click"
        content={
          <>
            <MpMenuOption label="Option 1" />
            <MpMenuOption label="Option 2" />
          </>
        }
      >
        <MpButton>Click trigger</MpButton>
      </MpMenu>

      <MpMenu
        trigger="hover"
        content={
          <>
            <MpMenuOption label="Option 1" />
            <MpMenuOption label="Option 2" />
          </>
        }
      >
        <MpButton>Hover trigger</MpButton>
      </MpMenu>
    </MpSpace>
  );
}
