export default function BasicSelection() {
  return (
    <MpFormItem layout="vertical" hideLabel>
      <MpSelect
        aria-label="Basic single selection"
        clearable
        variant="standard"
        placeholder="Select an option"
        options={["Eat", "Sleep"]}
      />
    </MpFormItem>
  );
}
