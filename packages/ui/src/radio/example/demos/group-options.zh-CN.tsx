import { useState } from "react";

const pickupPoints = [
  { id: 0, title: "集市" },
  { id: 1, title: "车站" },
  { id: 2, title: "机场", closed: true },
];

export default function PickupOptions() {
  const [pickupId, setPickupId] = useState(0);

  return (
    <section>
      <p>配送时段</p>
      <MpRadio.Group aria-label="配送时段" defaultValue="上午" options={["上午", "下午"]} />
      <p>自提点</p>
      <MpRadio.Group
        aria-label="自提点"
        value={pickupId}
        onChange={value => { if (typeof value === "number") setPickupId(value); }}
        options={pickupPoints}
        fieldNames={{ value: "id", label: "title", disabled: "closed" }}
        renderLabel={({ data, checked }) => checked ? <strong>{String(data.label)}</strong> : String(data.label)}
      />
      <output>已选自提点编号: {pickupId}</output>
    </section>
  );
}
