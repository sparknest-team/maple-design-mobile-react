import { useState } from "react";
import type { MapPoiKey, MapValue, MapProps } from "@maple-design/ui-react";

const ALIAS = {
  longitude: "lng",
  latitude: "lat",
  address: "addr",
  name: "poiName",
  province: "prov",
} as const;

const SCOPE: MapPoiKey[] = ["longitude", "latitude", "address", "name", "province"];

const geocoder: NonNullable<MapProps["geocoder"]> = async (lng, lat) => ({
  name: "广州塔",
  address: `广东省广州市海珠区阅江西路222号 (${lng.toFixed(3)}, ${lat.toFixed(3)})`,
  province: "广东省",
  city: "广州市",
});

export default function FieldAliasDemo() {
  const [record, setRecord] = useState<MapValue | null>({
    id: "warehouse-01",
    lng: 113.3245,
    lat: 23.1065,
  });

  return (
    <MpSpace direction="column">
      <MpMapSelect
        value={record}
        onChange={setRecord}
        fieldNames={ALIAS}
        fields={SCOPE}
        geocoder={geocoder}
        showName
        clearable
      />
      <p>业务对象（保留非地图字段 id）：{JSON.stringify(record)}</p>
    </MpSpace>
  );
}
