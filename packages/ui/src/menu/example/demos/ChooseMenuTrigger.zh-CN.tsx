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
        <MpButton>点击触发</MpButton>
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
        <MpButton>悬浮触发</MpButton>
      </MpMenu>
    </MpSpace>
  );
}
