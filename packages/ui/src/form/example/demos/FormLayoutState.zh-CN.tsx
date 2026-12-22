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
        <MpSpace wrap align="center" style={{ marginBottom: 12 }}>
          <MpRadio.Group
            variant="enclosed"
            size="sm"
            aria-label="表单布局"
            value={layout}
            options={[
              { label: "横向", value: "horizontal" },
              { label: "纵向", value: "vertical" },
              { label: "行内", value: "inline" },
            ]}
            onValueChange={next => {
              if (next === "horizontal" || next === "vertical" || next === "inline") setLayout(next);
            }}
          />
          <MpCheckbox checked={locked} onValueChange={next => setLocked(next === true)}>{"锁定表单"}</MpCheckbox>
          <MpCheckbox checked={readPretty} onValueChange={next => setReadPretty(next === true)}>{"阅读模式"}</MpCheckbox>
        </MpSpace>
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
