const options = [
  { label: "Eat", value: 1 },
  { label: "Sleep", value: 2 },
  { label: "Game", value: 3, disabled: true },
];

export default function SelectOptionData() {
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect variant="outline" aria-label="Options API" placeholder="Options API" options={options} clearable />
      <MpSelect variant="outline" aria-label="Options API (Multiple selection)" placeholder="Options API (Multiple selection)" options={options} clearable multiple />
    </MpSpace>
  );
}
