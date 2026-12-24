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
        {controlledOpen ? "Close menu" : "Open menu"}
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
        <MpButton>Menu trigger</MpButton>
      </MpMenu>
    </MpSpace>
  );
}
