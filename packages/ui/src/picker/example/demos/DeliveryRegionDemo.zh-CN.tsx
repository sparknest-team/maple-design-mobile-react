import regions from "@maple-design/ui-react/json/area.json";

export default function DeliveryRegion() {
  return <MpPicker title="配送地区" cascade columns={regions}
    columnLabels={["省级行政区", "城市", "区县"]} />;
}
