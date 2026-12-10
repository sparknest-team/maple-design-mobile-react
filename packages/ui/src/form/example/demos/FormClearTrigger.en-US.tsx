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
        label="Keyword"
        rules={[(value) => Boolean(value) || "Enter a keyword"]}
        validateTrigger="clear"
      >
        <MpInput
          value={model.keyword}
          clearable
          placeholder="Clearing validates immediately"
          onValueChange={(v) => setModel({ keyword: v ?? "" })}
        />
      </MpFormItem>
      <MpButton onClick={() => formRef.current?.resetFields()}>Reset</MpButton>
    </MpForm>
  );
}
