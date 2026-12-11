import { useRef, useState } from "react";
import type { CheckboxInstance, CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function ControlValue() {
  const control = useRef<CheckboxInstance>(null);
  const [value, setValue] = useState(false);
  const [selected, setSelected] = useState<CheckboxValue[]>([0]);

  return <MpSpace direction="column">
    <p>布尔模型始终返回布尔值；数组模型用 value 标识选项。 当前值：{String(value)}</p>
    <MpCheckbox ref={control} checked={value} onValueChange={next => setValue(next === true)}>启用通知</MpCheckbox>
    <MpSpace wrap>
      <MpButton size="sm" onClick={() => control.current?.toggle()}>切换选择</MpButton>
      <MpButton size="sm" onClick={() => control.current?.focus()}>聚焦</MpButton>
      <MpButton size="sm" onClick={() => setValue(false)}>重置</MpButton>
    </MpSpace>
    <p>数组模型：{JSON.stringify(selected, null, 2)}</p>
    <MpCheckbox checked={selected} value={0} onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>数值 0</MpCheckbox>
    <MpCheckbox checked={selected} value={false} onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>布尔 false</MpCheckbox>
    <p>只读允许聚焦，禁用不允许操作；Enter/空格只影响当前控件。</p>
    <MpCheckbox defaultChecked readOnly>只读</MpCheckbox>
    <MpCheckbox defaultChecked disabled>禁用</MpCheckbox>
  </MpSpace>;
}
