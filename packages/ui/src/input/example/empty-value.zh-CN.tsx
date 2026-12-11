import { useState } from "react";
export default function InputEmptyValue() {
  const [text, setText] = useState<string | null>("Hello");
  return (
    <MpSpace direction="column">
      <p>点清空图标得到 null；用 Backspace 删光得到空字符串。</p>
      <MpForm model={{ text }} layout="vertical">
        <MpFormItem field="text" label="关键词">
          <MpInput
            value={text}
            onValueChange={setText}
            editMode="direct"
            clearable
            emptyValue={null}
          />
        </MpFormItem>
      </MpForm>
      <MpButton onClick={() => setText("Hello")}>恢复初值</MpButton>
      <p>
        当前模型：<output>{JSON.stringify(text)}</output>
      </p>
    </MpSpace>
  );
}
