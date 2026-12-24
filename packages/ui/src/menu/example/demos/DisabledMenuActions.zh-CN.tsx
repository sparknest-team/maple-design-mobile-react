export default function DisabledMenuActions() {
  return (
    <MpSpace wrap>
      <MpMenu disabled content={<MpMenuOption label="Option 1" />}>
        <MpButton disabled>菜单禁用</MpButton>
      </MpMenu>

      <MpMenu
        content={
          <>
            <MpMenuOption label="可用选项" />
            <MpMenuOption label="禁用选项" disabled />
            <MpMenuOption label="另一个可用选项" />
          </>
        }
      >
        <MpButton>选项禁用</MpButton>
      </MpMenu>
    </MpSpace>
  );
}
