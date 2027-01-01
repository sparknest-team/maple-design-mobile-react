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
  name: "Canton Tower",
  address: `222 Yuejiang West Road, Haizhu District, Guangzhou (${lng.toFixed(3)}, ${lat.toFixed(3)})`,
  province: "Guangdong",
  city: "Guangzhou",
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
      <p>Business record (retains non-map id field): {JSON.stringify(record)}</p>
    </MpSpace>
  );
}
