import { useState } from "react";
const options = [
  { value: "dev", label: "Engineering" },
  { value: "design", label: "Design" },
  { value: "ops", label: "Operations", disabled: true },
];
export default function SelectPresentationSlots() {
  const [value, setValue] = useState<string[]>(["dev"]);
  const [selectedSlot, setSelectedSlot] = useState(false);
  const [triggerSlot, setTriggerSlot] = useState(false);
  const [clears, setClears] = useState(0);
  return (
    <MpSpace direction="column">
      <MpSpace>
        <MpCheckbox
          checked={selectedSlot}
          onValueChange={(next) => setSelectedSlot(next === true)}
        >
          Custom selection display
        </MpCheckbox>
        <MpCheckbox
          checked={triggerSlot}
          onValueChange={(next) => setTriggerSlot(next === true)}
        >
          Custom trigger
        </MpCheckbox>
      </MpSpace>
      <MpSelect
        value={value}
        onValueChange={(next) =>
          setValue(Array.isArray(next) ? next.map(String) : [])
        }
        options={options}
        multiple
        filterable
        clearable
        placeholder="Complex slot example"
        style={{ width: "320px" }}
        aria-label="Complex slot example"
        prefix={<MpTag>Prefix</MpTag>}
        suffix={<MpTag>Suffix</MpTag>}
        header={<MpTag>Menu header</MpTag>}
        footer={<MpTag>Menu footer</MpTag>}
        renderOption={(data) => <MpTag>Item: {data.label}</MpTag>}
        renderLabel={(data) => <MpTag>Selected: {data.label}</MpTag>}
        renderClearIcon={({ buttonProps: { type: _type, ...restProps } }) => (
          <MpButton
            {...restProps}
            size="xs"
            onClick={(event) => {
              setClears((count) => count + 1);
              restProps.onClick?.(event);
            }}
          >
            Clear via slot
          </MpButton>
        )}
        renderArrowIcon={() => <MpTag>Expand</MpTag>}
        renderSearchIcon={() => <MpTag>Search</MpTag>}
        loadingIcon={<MpTag>Load</MpTag>}
        renderEmpty={() => <MpTag>No matching options</MpTag>}
        renderRead={({ text }) => <MpTag>Read: {text}</MpTag>}
        renderSelected={
          selectedSlot
            ? () => <MpTag>Selected region: {value.join(" / ")}</MpTag>
            : undefined
        }
        renderTrigger={
          triggerSlot
            ? ({ buttonProps: { type: _type, ...restProps } }) => (
                <MpButton {...restProps}>Open picker via slot</MpButton>
              )
            : undefined
        }
      />
      <p role="status">
        Current value: {JSON.stringify(value)}; Clear via slot: {clears}
      </p>
    </MpSpace>
  );
}
