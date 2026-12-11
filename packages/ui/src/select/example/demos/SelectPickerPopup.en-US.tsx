const options = [
  { label: "Eat", value: 1 },
  { label: "Sleep", value: 2 },
  { label: "Game", value: 3, disabled: true },
];

const customOptions = options.map(({ label: name, value: id, disabled }) => ({
  name,
  id,
  disabled,
}));

export default function SelectPickerPopup() {
  return (
    <MpSpace direction="column" size={["3vmin", 0]}>
      <MpSelect
        editMode="popup"
        placeholder="Select an option"
        aria-label="Select an option"
        options={options}
      />
      <MpSelect
        editMode="popup"
        placeholder="Custom fields"
        aria-label="Custom fields"
        options={customOptions}
        fieldNames={{ label: "name", value: "id" }}
      />
      <MpSelect
        editMode="popup"
        placeholder="Picker Multiple selection"
        aria-label="Picker Multiple selection"
        clearable
        options={options}
        multiple
        showTags
      />
    </MpSpace>
  );
}
