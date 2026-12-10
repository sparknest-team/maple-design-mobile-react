import { zhCN } from "@maple-design/ui-react/locale";
import { useRef, useState } from "react";
import type { InputHandle } from "@maple-design/ui-react/input";

export default function EditName() {
  const editor = useRef<InputHandle>(null);
  const [name, setName] = useState<string | null>("小林");
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <button type="button" onClick={() => editor.current?.select()}>选中姓名</button>
      <MpForm>
        <MpForm.Item label="姓名">
          <MpInput instanceRef={editor} clearable emptyValue={null} editMode="popup" value={name} onChange={setName} />
        </MpForm.Item>
      </MpForm>
      <p>已保存的姓名：{name ?? "未填写"}</p>
    </MpLocaleProvider>
  );
}
