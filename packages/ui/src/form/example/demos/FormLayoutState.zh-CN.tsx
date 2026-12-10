import { useState } from "react";
import type { FormLayout } from "@maple-design/ui-react/form";
import { zhCN } from "@maple-design/ui-react/locale";
export default function FormLayoutState() {
  const [layout, setLayout] = useState<FormLayout>("horizontal");
  const [locked, setLocked] = useState(false);
  const [readPretty, setReadPretty] = useState(false);
  const [model, setModel] = useState({ owner: "库存组", note: "放在东门入口" });
  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <>
        <label>{"表单布局"}{" "}
          <select value={layout} onChange={event => {
            const value = event.currentTarget.value;
            if (value === "horizontal" || value === "vertical" || value === "inline") setLayout(value);
          }}>
            <option value="horizontal">{"横向"}</option>
            <option value="vertical">{"纵向"}</option>
            <option value="inline">{"行内"}</option>
          </select>
        </label>{" "}
        <label><input type="checkbox" checked={locked} onChange={event => setLocked(event.currentTarget.checked)} /> {"锁定表单"}</label>{" "}
        <label><input type="checkbox" checked={readPretty} onChange={event => setReadPretty(event.currentTarget.checked)} /> {"阅读模式"}</label>
        <MpForm model={model} layout={layout} disabled={locked} readPretty={readPretty}>
          <MpForm.Item label={"负责人"} field="owner">
            <MpInput value={model.owner} onValueChange={owner => setModel(previous => ({ ...previous, owner: owner ?? "" }))} />
          </MpForm.Item>
          <MpForm.Item label={"配送备注"} field="note" layout="vertical" disabled={false}>
            <MpInput value={model.note} onValueChange={note => setModel(previous => ({ ...previous, note: note ?? "" }))} />
          </MpForm.Item>
        </MpForm>
      </>
    </MpLocaleProvider>
  );
}
