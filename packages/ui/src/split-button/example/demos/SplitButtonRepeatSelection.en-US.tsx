import { useState } from "react";
import Message from "@maple-design/ui-react/message";

export default function SplitButtonRepeatSelection() {
  const [lastAction, setLastAction] = useState("");

  return (
    <MpSpace direction="column" align="flex-start">
      <MpSplitButton
        placement="bottom-start"
        offsetY={8}
        popupMaxHeight={160}
        hideOnSelect={false}
        onClick={() => setLastAction("publish")}
        onSelect={(value, option) => {
          setLastAction(String(value));
          Message.info(String(option.label));
        }}
        content={
          <>
            <MpMenuOption label="Save draft" value="draft" />
            <MpMenuOption label="Save and publish" value="publish" />
            <MpMenuOption label="Unavailable" value="restricted" disabled />
          </>
        }
      >
        Choose action
      </MpSplitButton>
      <span aria-live="polite">Last action: {lastAction || "None"}</span>
      <span>The menu stays open after selection; click outside to close.</span>
    </MpSpace>
  );
}
