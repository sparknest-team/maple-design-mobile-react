import { showActionSheet, type ActionSheetOptions } from "@maple-design/ui-react/action-sheet";
import "@maple-design/ui-react/action-sheet/style";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const actions = [
  { name: "选项 01", icon: "user-circle-fill" },
  { name: "选项 02", icon: "notebook" },
  { name: "选项 03", icon: "wifi" },
];
const colors = ["var(--mp-sys-color-status-success)", "var(--mp-sys-color-status-warning)", "var(--mp-sys-color-status-info)"];
const disabledActions = actions.map((action, index) => ({ ...action, disabled: index === 2 }));
const coloredActions = actions.map((action, index) => ({ ...action, color: colors[index] }));

function notify(action: { name: string }) {
  Message("您选择的是:" + action.name);
}

export default function ActionSheetService() {
  async function open(options: ActionSheetOptions = {}) {
    const result = await showActionSheet({ actions, ...options });
    if (result && result !== "close") notify(result);
  }

  return (
    <MpSpace direction="column" size={["3vmin", "4vmin"]}>
      <MpButton status="primary" block onClick={() => open()}>基本使用</MpButton>
      <MpButton status="primary" block onClick={() => open({ title: "选择一个你喜欢的吧" })}>修改标题</MpButton>
      <MpButton status="primary" block onClick={() => open({ actions: disabledActions })}>禁用选项</MpButton>
      <MpButton status="primary" block onClick={() => showActionSheet({ actions, closeOnClickAction: false, onSelect: notify })}>禁用点击选项时关闭动作面板</MpButton>
      <MpButton status="primary" block onClick={() => open({ actions: coloredActions })}>自定义选项样式</MpButton>
    </MpSpace>
  );
}
