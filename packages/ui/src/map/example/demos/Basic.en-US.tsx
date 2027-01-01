import { useState } from "react";
import type { MapValue } from "@maple-design/ui-react";

const INITIAL_LOCATION: MapValue = {
  longitude: 116.397428,
  latitude: 39.90923,
  address: "Beijing example location",
  name: "Central Plaza",
  province: "Beijing",
  city: "Beijing",
};

export default function BasicDemo() {
  const [location, setLocation] = useState<MapValue | null>(INITIAL_LOCATION);

  return (
    <MpSpace direction="column">
      <p>
        When no map SDK key is configured, the component runs in local mode without requesting
        geolocation permissions or making network calls. Use the buttons to update the controlled
        location model.
      </p>
      <MpSpace wrap>
        <MpButton
          onClick={() =>
            setLocation({
              longitude: 121.473701,
              latitude: 31.230416,
              address: "Shanghai example location",
              name: "People Square",
              province: "Shanghai",
              city: "Shanghai",
            })
          }
        >
          Use Shanghai example location
        </MpButton>
        <MpButton onClick={() => setLocation({ ...INITIAL_LOCATION })}>Reset position</MpButton>
      </MpSpace>
      <p role="status">
        Current location: {location?.address} ({location?.longitude}, {location?.latitude})
      </p>
      <MpMap value={location} onChange={setLocation} showName style={{ height: 300 }} />
    </MpSpace>
  );
}
