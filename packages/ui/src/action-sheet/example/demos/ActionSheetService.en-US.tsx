import { showActionSheet, type ActionSheetOptions } from "@maple-design/ui-react/action-sheet";
import "@maple-design/ui-react/action-sheet/style";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const actions = [
  { name: "Item 01", icon: "user-circle-fill" },
  { name: "Item 02", icon: "notebook" },
  { name: "Item 03", icon: "wifi" },
];
const colors = ["var(--mp-sys-color-status-success)", "var(--mp-sys-color-status-warning)", "var(--mp-sys-color-status-info)"];
const disabledActions = actions.map((action, index) => ({ ...action, disabled: index === 2 }));
const coloredActions = actions.map((action, index) => ({ ...action, color: colors[index] }));

function notify(action: { name: string }) {
  Message("Selected: " + action.name);
}

export default function ActionSheetService() {
  async function open(options: ActionSheetOptions = {}) {
    const result = await showActionSheet({ actions, ...options });
    if (result && result !== "close") notify(result);
  }

  return (
    <MpSpace direction="column" size={["3vmin", "4vmin"]}>
      <MpButton status="primary" block onClick={() => open()}>Open sheet</MpButton>
      <MpButton status="primary" block onClick={() => open({ title: "Choose an item" })}>Custom title</MpButton>
      <MpButton status="primary" block onClick={() => open({ actions: disabledActions })}>Disabled item</MpButton>
      <MpButton status="primary" block onClick={() => showActionSheet({ actions, closeOnClickAction: false, onSelect: notify })}>Keep the sheet open after selecting</MpButton>
      <MpButton status="primary" block onClick={() => open({ actions: coloredActions })}>Custom item styles</MpButton>
    </MpSpace>
  );
}
