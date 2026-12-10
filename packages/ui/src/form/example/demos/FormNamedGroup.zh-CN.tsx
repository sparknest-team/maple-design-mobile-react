import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";
export default function FormNamedGroup() {
  const [phone, setPhone] = useState(false);
  const [model, setModel] = useState({ email: "", phone: "" });
  return (
    <MpLocaleProvider locale="zh-CN" messages={{"zh-CN": zhCN}}>
      <>
        <label><input type="checkbox" checked={phone} onChange={event => setPhone(event.currentTarget.checked)} /> {"添加电话字段"}</label>
        <MpForm model={model} layout="vertical">
          <MpForm.Item label={"发货联系人"}>
            <MpForm.Item noStyle field="email">
              <input type="email" aria-label={phone ? "电子邮箱" : undefined} value={model.email}
                onChange={event => {
                  const email = event.currentTarget.value;
                  setModel(previous => ({ ...previous, email }));
                }} />
            </MpForm.Item>
            {phone && <MpForm.Item noStyle field="phone">
              <MpInput type="tel" aria-label={"电话号码"} value={model.phone}
                onValueChange={value => setModel(previous => ({ ...previous, phone: value ?? "" }))} />
            </MpForm.Item>}
          </MpForm.Item>
        </MpForm>
      </>
    </MpLocaleProvider>
  );
}
