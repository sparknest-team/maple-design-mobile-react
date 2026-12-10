import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";

export default function SelectChildOptions() {
  const [multiple, setMultiple] = useState(true);
  const [filterable, setFilterable] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>([]);

  return (
    <MpSpace direction="column">
      <MpSpace>
        <MpCheckbox checked={multiple} onValueChange={next => {
          setMultiple(next === true);
          setValue(next === true ? [] : undefined);
        }}>多选</MpCheckbox>
        <MpCheckbox checked={filterable} onValueChange={next => setFilterable(next === true)}>允许搜索</MpCheckbox>
        <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>禁用研发选项</MpCheckbox>
        <MpButton onClick={() => setValue(multiple ? [] : undefined)}>清空选择</MpButton>
      </MpSpace>
      <MpSelect
        aria-label="子组件选项审查"
        placeholder="子组件选项审查"
        style={{ width: 280 }}
        multiple={multiple}
        filterable={filterable}
        clearable
        value={value}
        onValueChange={setValue}
      >
        <MpSelect.OptGroup label="研发组" renderLabel={() => <MpTag>研发组插槽</MpTag>}>
          <MpSelect.Option
            value="dev"
            label="研发"
            disabled={disabled}
            tagProps={{ size: "sm" }}
            index={0}
            icon={<MpTag>图标</MpTag>}
            suffix={<MpTag>后缀</MpTag>}
          >
            {({ selected }) => <MpTag>{selected ? "已选研发" : "选择研发"}</MpTag>}
          </MpSelect.Option>
        </MpSelect.OptGroup>
      </MpSelect>
      <p role="status">当前值：{JSON.stringify(value)}</p>
    </MpSpace>
  );
}
