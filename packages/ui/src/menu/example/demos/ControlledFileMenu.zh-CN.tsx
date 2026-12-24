import { useState } from "react";

export default function ControlledFileMenu() {
  const [controlledOpen, setControlledOpen] = useState(false);

  return (
    <MpSpace direction="column">
      <MpButton
        onMouseDown={event => event.stopPropagation()}
        onClick={event => {
          event.stopPropagation();
          setControlledOpen(current => !current);
        }}
      >
        {controlledOpen ? "关闭菜单" : "打开菜单"}
      </MpButton>

      <MpMenu
        open={controlledOpen}
        onOpenChange={setControlledOpen}
        content={
          <>
            <MpMenuOption label="Option 1" />
            <MpMenuOption label="Option 2" />
          </>
        }
      >
        <MpButton>菜单触发器</MpButton>
      </MpMenu>
    </MpSpace>
  );
}
