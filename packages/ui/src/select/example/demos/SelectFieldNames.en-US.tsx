const options = [
  { name: "Eat", id: 1 },
  { name: "Sleep", id: 2 },
  { name: "Game", id: 3, disabled: true },
];

export default function SelectFieldNames() {
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect variant="outline" aria-label="Custom fields" placeholder="Custom fields" options={options} clearable fieldNames={{ label: "name", value: "id" }} />
    </MpSpace>
  );
}
