import { useState } from "react";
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

function handleSelect(action: { name: string }) {
  Message("您选择的是:" + action.name);
}

export default function ActionSheetExamples() {
  const [open, setOpen] = useState(false);
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);
  const [show4, setShow4] = useState(false);

  return (
    <>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="warning" block onClick={() => setOpen(true)}>基本使用</MpButton>
        <MpButton status="warning" block onClick={() => setShow1(true)}>修改标题</MpButton>
        <MpButton status="warning" block onClick={() => setShow2(true)}>禁用选项</MpButton>
        <MpButton status="warning" block onClick={() => setShow3(true)}>禁用点击选项时关闭动作面板</MpButton>
        <MpButton status="warning" block onClick={() => setShow4(true)}>自定义选项样式</MpButton>
      </MpSpace>
      <MpActionSheet open={open} onOpenChange={setOpen} actions={actions} onSelect={handleSelect} />
      <MpActionSheet open={show1} onOpenChange={setShow1} title="选择一个你喜欢的吧" actions={actions} onSelect={handleSelect} />
      <MpActionSheet open={show2} onOpenChange={setShow2} actions={disabledActions} onSelect={handleSelect} />
      <MpActionSheet open={show3} onOpenChange={setShow3} closeOnClickAction={false} actions={actions} onSelect={handleSelect} />
      <MpActionSheet open={show4} onOpenChange={setShow4} actions={coloredActions} onSelect={handleSelect} />
    </>
  );
}
