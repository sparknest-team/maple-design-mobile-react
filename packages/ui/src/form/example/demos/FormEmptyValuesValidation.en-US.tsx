import { useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

const options = [
  { value: 1, label: "Engineering" },
  { value: 2, label: "Product" },
];

export default function FormEmptyValuesValidation() {
  const formRef = useRef<FormInstance>(null);
  const [model, setModel] = useState<{ department: number | null | undefined }>({ department: -1 });
  const [result, setResult] = useState("Not validated");

  async function validate() {
    const errors = await formRef.current?.validate();
    setResult(errors ? "Required error" : "Valid");
  }

  return (
    <MpSpace direction="column" align="stretch">
      <p style={{ margin: 0 }}>Validate the initial -1, then select a department and validate again. Clearing restores -1.</p>
      <MpForm ref={formRef} model={model} layout="vertical" emptyValues={[null, undefined, -1]}>
        <MpFormItem field="department" label="Department" required>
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
        <MpButton onClick={() => void validate()}>Validate</MpButton>
      </MpSpace>
      <p role="status" style={{ margin: 0 }}>
        {result}
      </p>
      <p style={{ margin: 0 }}>
        Current model: <output>{String(model.department)}</output>
      </p>
    </MpSpace>
  );
}
