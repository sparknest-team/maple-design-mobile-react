import { useRef, useState } from "react";
import type { RadioInstance, RadioValue } from "@maple-design/ui-react/radio";

export default function ControlValue() {
  const control = useRef<RadioInstance>(null);
  const [value, setValue] = useState<RadioValue | null>(null);

  return <MpSpace direction="column">
    <p>null 表示未选中；重复选择不会取消。 当前值：{value === null ? "" : String(value)}</p>
    <MpRadio ref={control} modelValue={value} value={false} onValueChange={setValue}>选择 false 选项</MpRadio>
    <MpSpace wrap>
      <MpButton size="sm" onClick={() => control.current?.select()}>选中</MpButton>
      <MpButton size="sm" onClick={() => control.current?.focus()}>聚焦</MpButton>
      <MpButton size="sm" onClick={() => setValue(null)}>重置</MpButton>
    </MpSpace>
    <p>只读允许聚焦，禁用不允许操作；Enter/空格只影响当前控件。</p>
    <MpRadio defaultValue readOnly>只读</MpRadio>
    <MpRadio defaultValue disabled>禁用</MpRadio>
  </MpSpace>;
}
