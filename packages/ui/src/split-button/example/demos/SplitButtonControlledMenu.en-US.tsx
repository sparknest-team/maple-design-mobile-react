import { useState } from "react";
import Message from "@maple-design/ui-react/message";

export default function SplitButtonControlledMenu() {
  const [open, setOpen] = useState(false);

  return (
    <MpSpace direction="column" align="flex-start">
      <MpSpace wrap>
        <MpButton
          onClick={event => {
            event.stopPropagation();
            setOpen(true);
          }}
        >
          Open menu
        </MpButton>
        <MpButton
          onClick={event => {
            event.stopPropagation();
            setOpen(false);
          }}
        >
          Close menu
        </MpButton>
      </MpSpace>
      <MpSplitButton
        open={open}
        onOpenChange={setOpen}
        onClick={() => Message.info("Published")}
        onSelect={(_value, option) => Message.info(String(option.label))}
        content={
          <>
            <MpMenuOption label="Save draft" value="draft" />
            <MpMenuOption label="Save and publish" value="publish" />
            <MpMenuOption label="Unavailable" value="restricted" disabled />
          </>
        }
      >
        Publish
      </MpSplitButton>
      <span aria-live="polite">{open ? "Opened" : "Closed"}</span>
    </MpSpace>
  );
}
