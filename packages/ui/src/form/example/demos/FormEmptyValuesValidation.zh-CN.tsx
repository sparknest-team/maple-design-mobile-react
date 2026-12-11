import { useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const options = [
  { value: 1, label: "研发" },
  { value: 2, label: "产品" },
];

export default function FormEmptyValuesValidation() {
  const formRef = useRef<FormInstance>(null);
  const [model, setModel] = useState<{ department: number | null | undefined }>({ department: -1 });
  const [result, setResult] = useState("尚未校验");

  async function validate() {
    const errors = await formRef.current?.validate();
    setResult(errors ? "存在必填错误" : "校验通过");
  }

  return (
    <MpSpace direction="column" align="stretch">
      <p style={{ margin: 0 }}>先校验初始 -1，再选择部门并校验；点击清空后会回到 -1。</p>
      <MpForm ref={formRef} model={model} layout="vertical" emptyValues={[null, undefined, -1]}>
        <MpFormItem field="department" label="部门" required>
          <MpSelect
            value={model.department}
            options={options}
            editMode="direct"
            clearable
            emptyValue={-1}
            onValueChange={(v) =>
              setModel({ department: typeof v === "number" ? v : v == null ? -1 : -1 })
            }
          />
        </MpFormItem>
      </MpForm>
      <MpSpace>
        <MpButton onClick={() => void validate()}>校验</MpButton>
      </MpSpace>
      <p role="status" style={{ margin: 0 }}>
        {result}
      </p>
      <p style={{ margin: 0 }}>
        当前模型: <output>{String(model.department)}</output>
      </p>
    </MpSpace>
  );
}
