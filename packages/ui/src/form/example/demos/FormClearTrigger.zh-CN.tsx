import { useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

export default function FormClearTrigger() {
  const formRef = useRef<FormInstance>(null);
  const [model, setModel] = useState({ keyword: "Maple" });

  return (
    <MpForm
      ref={formRef}
      model={model}
      onModelChange={(next) => setModel({ keyword: String(next.keyword ?? "") })}
    >
      <MpFormItem
        field="keyword"
        label="关键词"
        rules={[(value) => Boolean(value) || "请输入关键词"]}
        validateTrigger="clear"
      >
        <MpInput
          value={model.keyword}
          clearable
          placeholder="清空后立即校验"
          onValueChange={(v) => setModel({ keyword: v ?? "" })}
        />
      </MpFormItem>
      <MpButton onClick={() => formRef.current?.resetFields()}>重置</MpButton>
    </MpForm>
  );
}
