import regions from "@maple-design/ui-react/json/area.json";

export default function DeliveryRegion() {
  return <MpPicker title="Delivery region" cascade columns={regions}
    columnLabels={["Province", "City", "District"]} />;
}
