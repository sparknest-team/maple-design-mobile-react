import { fieldEditModeProp } from "../_components/field-edit-mode";
import { componentSizeProp } from "../_utils/component-size-prop";
import { fieldLoadingProps, fieldStatusProp, fieldVariantProp } from "../field-decorator/props";
import { triggerProps } from "../trigger/props";
import { DEFAULT_MAP_ZOOM, DEFAULT_SEARCH_DELAY } from "./core/config";
import type { MapProps, MapSelectProps, MapVendor } from "./types";
import { DEFAULT_POI_ALIAS, DEFAULT_POI_SCOPE } from "./core/value-model";

const inheritedBoolean = { type: Boolean, default: undefined } as const;

const mapSharedOptionalProps = {
  vendor: { type: String, default: undefined },
  provider: { type: Object, default: undefined },
  apiKey: { type: String, default: undefined },
  securityJsCode: { type: String, default: undefined },
  serviceHost: { type: String, default: undefined },
  mapId: { type: String, default: undefined },
  sdkUrl: { type: String, default: undefined },
  plugins: { type: Array, default: undefined },
  language: { type: String, default: undefined },
  region: { type: String, default: undefined },
  coordinateType: { type: String, default: undefined },
  adcodeResolver: { type: Function, default: undefined },
  locator: { type: Function, default: undefined },
  loader: { type: Object, default: undefined },
  search: { type: Function, default: undefined },
  geocoder: { type: Function, default: undefined },
  value: { type: Object, default: undefined },
  defaultValue: { type: Object, default: undefined },
  searchDelay: {
    type: Number,
    default: undefined,
    validator: (delay: number) => delay === undefined || (Number.isFinite(delay) && delay >= 0),
  },
  fields: { type: Array, default: undefined },
  fieldNames: { type: Object, default: undefined },
  center: { type: Array, default: undefined },
  zoom: { type: Number, default: undefined },
  searchable: inheritedBoolean,
  showName: inheritedBoolean,
  controls: { type: [Boolean, Object], default: undefined },
  showEditButton: inheritedBoolean,
  showTips: inheritedBoolean,
  disabled: inheritedBoolean,
  readOnly: inheritedBoolean,
  popupContainer: triggerProps.popupContainer,
} as const;

export const mapProps = {
  ...mapSharedOptionalProps,
  vendor: { type: String, default: "amap" as MapVendor },
  searchDelay: {
    type: Number,
    default: DEFAULT_SEARCH_DELAY,
    validator: (delay: number) => Number.isFinite(delay) && delay >= 0,
  },
  fields: { type: Array, default: () => [...DEFAULT_POI_SCOPE] },
  fieldNames: { type: Object, default: () => ({ ...DEFAULT_POI_ALIAS }) },
  zoom: { type: Number, default: DEFAULT_MAP_ZOOM },
  searchable: { type: Boolean, default: true },
  showName: { type: Boolean, default: true },
  showEditButton: { type: Boolean, default: false },
  showTips: { type: Boolean, default: true },
} as const satisfies Partial<Record<keyof MapProps, unknown>>;

export const mapSelectProps = {
  ...fieldLoadingProps,
  ...mapSharedOptionalProps,
  size: componentSizeProp,
  variant: { ...fieldVariantProp, default: undefined },
  status: fieldStatusProp,
  readPretty: inheritedBoolean,
  editMode: fieldEditModeProp,
  placeholder: { type: String, default: undefined },
  clearable: { type: Boolean, default: false },
  emptyValue: { type: [Object, Function], default: undefined },
  emptyValues: { type: Array, default: undefined },
  emptyText: { type: String, default: undefined },
  beforeCommit: Function,
  open: inheritedBoolean,
  defaultOpen: { type: Boolean, default: false },
  mapStyle: { type: Object, default: () => ({ height: "56vh" }) },
  popupProps: { type: Object, default: undefined },
  name: { type: String, default: undefined },
} as const satisfies Partial<Record<keyof MapSelectProps, unknown>>;
