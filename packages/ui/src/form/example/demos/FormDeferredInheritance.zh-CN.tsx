import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";
export default function FormDeferredInheritance() {
  const [deferred, setDeferred] = useState(true);
  const [model, setModel] = useState({ carrier: "北区物流", region: "东区" });
  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <>
        <label><input type="checkbox" checked={deferred} onChange={event => setDeferred(event.currentTarget.checked)} /> {"弹层确认后保存"}</label>
        <MpForm model={model} layout="vertical" editMode={deferred ? "popup" : "direct"}>
          <MpForm.Item label={"承运商"} field="carrier">
            <MpInput value={model.carrier} onValueChange={carrier => setModel(previous => ({ ...previous, carrier: carrier ?? "" }))} />
          </MpForm.Item>
          <MpForm.Item label={"配送区域"} field="region">
            <MpInput editMode="direct" value={model.region} onValueChange={region => setModel(previous => ({ ...previous, region: region ?? "" }))} />
          </MpForm.Item>
        </MpForm>
        <pre>{JSON.stringify(model)}</pre>
      </>
    </MpLocaleProvider>
  );
}
