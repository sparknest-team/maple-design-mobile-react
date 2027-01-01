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
        <MpCheckbox checked={multiple} onChange={next => {
          setMultiple(next === true);
          setValue(next === true ? [] : undefined);
        }}>Multiple selection</MpCheckbox>
        <MpCheckbox checked={filterable} onChange={next => setFilterable(next === true)}>Allow search</MpCheckbox>
        <MpCheckbox checked={disabled} onChange={next => setDisabled(next === true)}>Disable engineering option</MpCheckbox>
        <MpButton onClick={() => setValue(multiple ? [] : undefined)}>Clear selection</MpButton>
      </MpSpace>
      <MpSelect
        aria-label="Child component options"
        placeholder="Child component options"
        style={{ width: 280 }}
        multiple={multiple}
        filterable={filterable}
        clearable
        value={value}
        onChange={setValue}
      >
        <MpSelect.OptGroup label="Engineering group" renderLabel={() => <MpTag>Engineering group slot</MpTag>}>
          <MpSelect.Option
            value="dev"
            label="Engineering"
            disabled={disabled}
            tagProps={{ size: "sm" }}
            index={0}
            icon={<MpTag>Icon</MpTag>}
            suffix={<MpTag>Suffix</MpTag>}
          >
            {({ selected }) => <MpTag>{selected ? "Engineering selected" : "Select Engineering"}</MpTag>}
          </MpSelect.Option>
        </MpSelect.OptGroup>
      </MpSelect>
      <p role="status">Current value: {JSON.stringify(value)}</p>
    </MpSpace>
  );
}
