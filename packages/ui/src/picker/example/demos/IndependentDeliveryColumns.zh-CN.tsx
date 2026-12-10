const columns = [
  [{ text: "周一", value: "mon" }, { text: "周二", value: "tue" }],
  [{ text: "上午", value: "am" }, { text: "下午", value: "pm" }],
  [{ text: "上门配送", value: "home" }, { text: "门店自取", value: "pickup" }],
];

export default function IndependentDeliveryColumns() {
  return (
    <MpPicker columns={columns} defaultValue={["mon", "pm", "home"]} title="安排配送"
      columnLabels={["星期", "时段", "方式"]} />
  );
}
