import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const actions = [
  { name: "选项 01", icon: "user-circle-fill" },
  { name: "选项 02", icon: "notebook" },
  { name: "选项 03", icon: "wifi" },
];
const colors = ["var(--mp-color-success)", "var(--mp-color-warning)", "var(--mp-color-info)"];
const disabledActions = actions.map((action, index) => ({ ...action, disabled: index === 2 }));
const coloredActions = actions.map((action, index) => ({ ...action, color: colors[index] }));

function notify(action: { name: string }) {
  Message("您选择的是:" + action.name);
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
        <MpButton status="warning" block onClick={() => show("basic")}>基本使用</MpButton>
        <MpButton status="warning" block onClick={() => show("title")}>修改标题</MpButton>
        <MpButton status="warning" block onClick={() => show("disabled")}>禁用选项</MpButton>
        <MpButton status="warning" block onClick={() => show("keepOpen")}>禁用点击选项时关闭动作面板</MpButton>
        <MpButton status="warning" block onClick={() => show("colors")}>自定义选项样式</MpButton>
      </MpSpace>
      <MpActionSheet open={open} onOpenChange={setOpen}
        title={mode === "title" ? "选择一个你喜欢的吧" : undefined}
        actions={mode === "disabled" ? disabledActions : mode === "colors" ? coloredActions : actions}
        closeOnClickAction={mode !== "keepOpen"} onSelect={notify} />
    </>
  );
}
