const rows = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  name: "Row " + (index + 1),
}));

export default function BoundedScroll() {
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpList
        data={rows}
        maxHeight={180}
        scrollbar={false}
        header="Native scrollbar"
        renderItem={({ item }) => <MpListItem key={item.id}>{item.name}</MpListItem>}
      />
      <MpList
        data={rows}
        maxHeight="12rem"
        scrollbar={{ type: "track" }}
        size="sm"
        split={false}
        header="Custom scrollbar without separators"
        renderItem={({ item }) => <MpListItem key={item.id}>{item.name}</MpListItem>}
      />
    </MpSpace>
  );
}
