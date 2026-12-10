import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const actions = [
  { name: "Item 01", icon: "user-circle-fill" },
  { name: "Item 02", icon: "notebook" },
  { name: "Item 03", icon: "wifi" },
];
const colors = ["var(--mp-color-success)", "var(--mp-color-warning)", "var(--mp-color-info)"];
const disabledActions = actions.map((action, index) => ({ ...action, disabled: index === 2 }));
const coloredActions = actions.map((action, index) => ({ ...action, color: colors[index] }));

function notify(action: { name: string }) {
  Message("Selected: " + action.name);
}

type Mode = "basic" | "title" | "disabled" | "keepOpen" | "colors";

export default function ActionSheetExamples() {
  const [mode, setMode] = useState<Mode>("basic");
  const [open, setOpen] = useState(false);
  function show(next: Mode) {
    setMode(next);
    setOpen(true);
  }
  return (
    <>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="warning" block onClick={() => show("basic")}>Open sheet</MpButton>
        <MpButton status="warning" block onClick={() => show("title")}>Custom title</MpButton>
        <MpButton status="warning" block onClick={() => show("disabled")}>Disabled item</MpButton>
        <MpButton status="warning" block onClick={() => show("keepOpen")}>Keep the sheet open after selecting</MpButton>
        <MpButton status="warning" block onClick={() => show("colors")}>Custom item styles</MpButton>
      </MpSpace>
      <MpActionSheet open={open} onOpenChange={setOpen}
        title={mode === "title" ? "Choose an item" : undefined}
        actions={mode === "disabled" ? disabledActions : mode === "colors" ? coloredActions : actions}
        closeOnClickAction={mode !== "keepOpen"} onSelect={notify} />
    </>
  );
}
