const parcels = [
  { id: "015", location: "前台" },
  { id: "029", location: "南门" },
  { id: "036", location: "东门" },
];

export default function ListBasic() {
  return (
    <MpList
      header="待领取包裹"
      footer="共 3 件包裹"
      data={parcels}
      renderItem={({ item }) => <MpListItem key={item.id}>{item.id} · {item.location}</MpListItem>}
    />
  );
}
