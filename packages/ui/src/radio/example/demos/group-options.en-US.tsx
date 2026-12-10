import { useState } from "react";

const pickupPoints = [
  { id: 0, title: "Market" },
  { id: 1, title: "Station" },
  { id: 2, title: "Airport", closed: true },
];

export default function PickupOptions() {
  const [pickupId, setPickupId] = useState(0);

  return (
    <section>
      <p>Delivery window</p>
      <MpRadio.Group aria-label="Delivery window" defaultValue="Morning" options={["Morning", "Afternoon"]} />
      <p>Pickup point</p>
      <MpRadio.Group
        aria-label="Pickup point"
        value={pickupId}
        onChange={value => { if (typeof value === "number") setPickupId(value); }}
        options={pickupPoints}
        fieldNames={{ value: "id", label: "title", disabled: "closed" }}
        renderLabel={({ data, checked }) => checked ? <strong>{String(data.label)}</strong> : String(data.label)}
      />
      <output>Selected pickup ID: {pickupId}</output>
    </section>
  );
}
