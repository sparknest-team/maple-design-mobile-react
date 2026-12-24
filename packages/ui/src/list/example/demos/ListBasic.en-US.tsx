const items = [
  { name: "Alice", value: "138 0000 0001" },
  { name: "Bob", value: "138 0000 0002" },
  { name: "Carol", value: "138 0000 0003" },
];

export default function ListBasic() {
  return (
    <MpList
      data={items}
      bordered
      header="Contact"
      footer={`${items.length} items`}
      renderItem={({ item, index }) => (
        <MpListItem key={item.name} prefix={index + 1} suffix={item.value}>
          {item.name}
        </MpListItem>
      )}
    />
  );
}
