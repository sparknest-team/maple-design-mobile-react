const items = [
  { name: "Alice", value: "138 0000 0001" },
  { name: "Bob", value: "138 0000 0002" },
  { name: "Carol", value: "138 0000 0003" },
];

export default function ListManual() {
  return (
    <MpList size="lg">
      {items.map((item) => (
        <MpListItem key={item.name}>{item.name}</MpListItem>
      ))}
    </MpList>
  );
}
