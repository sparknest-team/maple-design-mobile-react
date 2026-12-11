const regions = [
  { text: "北区", value: "north", children: [
    { text: "机场配送站", value: "airport" },
    { text: "中心配送站", value: "central" },
  ] },
  { text: "南区", value: "south", children: [
    { text: "公园配送站", value: "park" },
    { text: "火车站配送点", value: "rail" },
  ] },
];

export default function CascadingDepots() {
  return (
    <MpPicker columns={regions} cascade defaultValue={["north", "airport"]} title="配送网点"
      columnLabels={["区域", "配送站"]} />
  );
}
