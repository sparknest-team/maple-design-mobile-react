import { useState } from "react";
export default function InputEmptyValue() {
  const [text, setText] = useState<string | null>("Hello");
  return (
    <MpSpace direction="column">
      <p>
        The clear icon produces null; Backspace to empty produces an empty
        string.
      </p>
      <MpForm model={{ text }} layout="vertical">
        <MpFormItem field="text" label="Keyword">
          <MpInput
            value={text}
            onValueChange={setText}
            editMode="direct"
            clearable
            emptyValue={null}
          />
        </MpFormItem>
      </MpForm>
      <MpButton onClick={() => setText("Hello")}>
        Restore initial value
      </MpButton>
      <p>
        Current model: <output>{JSON.stringify(text)}</output>
      </p>
    </MpSpace>
  );
}
