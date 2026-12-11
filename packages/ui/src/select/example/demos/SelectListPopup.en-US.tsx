const options = [
  { label: "Eat", value: 1 },
  { label: "Sleep", value: 2 },
  { label: "Game", value: 3, disabled: true },
];

export default function SelectListPopup() {
  return (
    <>
      <MpSpace direction="column" size={["3vmin", 0]}>
        <MpSelect
          editMode="popup"
          placeholder="Select an option"
          aria-label="Select an option"
          options={options}
        />
        <MpSelect
          editMode="popup"
          placeholder="List Multiple selection"
          aria-label="List Multiple selection"
          clearable
          options={options}
          multiple
          showTags
        />
      </MpSpace>
      <div style={{ height: 200 }} aria-hidden="true" />
    </>
  );
}
