import { Activity, useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const budget = { general: "", project: "" };

export default function ActivityValidation() {
  const form = useRef<FormInstance>(null);
  const [visible, setVisible] = useState(true);

  return (
    <section>
      <MpSpace wrap>
        <MpButton size="sm" onClick={() => setVisible(value => !value)}>{visible ? "隐藏专项预算" : "显示专项预算"}</MpButton>
        <MpButton size="sm" onClick={() => form.current?.setFields({
          general: { message: "请填写常规预算。" },
          project: { message: "专项预算缺少用途。" },
        })}>设置初始错误</MpButton>
        <MpButton size="sm" onClick={() => form.current?.setFields({
          project: { message: "专项预算超出额度。" },
        })}>更新专项预算错误</MpButton>
        <MpButton size="sm" onClick={() => form.current?.clearValidate()}>清除校验</MpButton>
      </MpSpace>
      <MpForm ref={form} model={budget} layout="vertical">
        <MpForm.Item label="经费审核">
          <MpForm.Item field="general" noStyle>
            <MpInput aria-label="常规预算" placeholder="常规预算" />
          </MpForm.Item>
          <Activity mode={visible ? "visible" : "hidden"}>
            <MpForm.Item field="project" noStyle>
              <MpInput aria-label="专项预算" placeholder="专项预算" />
            </MpForm.Item>
          </Activity>
        </MpForm.Item>
      </MpForm>
    </section>
  );
}
