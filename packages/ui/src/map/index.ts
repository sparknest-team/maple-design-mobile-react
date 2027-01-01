import { MapSelect } from "./MapSelect";
import { MapView } from "./MapView";

export const Map = Object.assign(MapView, {
  Select: MapSelect,
});

export {
  MapView,
  MapSelect,
  Map as _MapComponent,
  MapSelect as _MapSelectComponent,
};

export { mapProps, mapSelectProps } from "./props";

export { createAdcodeResolver } from "@sparknest/map-core";

export type {
  MapPoiKey,
  MapFieldNames,
  MapSelectPopupProps,
  MapValue,
  MapSuggestion,
  MapLoadErrorSource,
  MapPhase,
  MapStatus,
  MapSelectReadSlotProps,
  MapSelectSlots,
  MapExpose,
  MapInstance,
  MapEmits,
  MapSelectExpose,
  MapSelectInstance,
  MapSelectEmits,
  MapProps,
  MapSelectProps,
} from "./types";

export default Map;
