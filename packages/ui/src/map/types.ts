import type { CSSProperties, FocusEvent, HTMLAttributes, ReactNode } from "react";
import type {
  AdcodeResolveContext,
  AdcodeResolver,
  BuiltinVendorId,
  CameraOptions,
  CameraState,
  CoordinateSystem,
  GeocodeOptions,
  GeocodeResult,
  GeocoderConfig,
  LocateResult,
  Locator,
  MapCapabilities,
  MapClickEvent,
  MapError,
  MapErrorCode,
  MapFullscreenChangeEvent,
  MapInstance as CoreMapInstance,
  MapLoaderOptions,
  MapPlugin,
  MapProvider,
  MapRegionFieldNames,
  MapRegionOption,
  PoiItem,
  SdkState,
  SdkStatus,
  SearchOptions,
  SearchResponse,
  VendorId,
} from "@sparknest/map-core";
import type { ControlsPluginOptions } from "@sparknest/map-core/controls";
import type { CommitGuard } from "../_components/FieldEditor";
import type { ComponentSize, SemanticStatus } from "../utils/constants";
import type { FieldDecoratorLoadingProps, FieldDecoratorVariant } from "../field-decorator";
import type { PopupContainer } from "../trigger/AnchoredPopup";

export type {
  AdcodeResolveContext,
  AdcodeResolver,
  BuiltinVendorId,
  CameraOptions,
  CameraState,
  ControlsPluginOptions,
  CoordinateSystem,
  CoreMapInstance,
  GeocodeOptions,
  GeocodeResult,
  GeocoderConfig,
  LocateResult,
  Locator,
  MapCapabilities,
  MapClickEvent,
  MapError,
  MapErrorCode,
  MapFullscreenChangeEvent,
  MapLoaderOptions,
  MapPlugin,
  MapProvider,
  MapRegionFieldNames,
  MapRegionOption,
  PoiItem,
  SdkState,
  SdkStatus,
  SearchOptions,
  SearchResponse,
  VendorId,
};

export type MapControlsConfig = ControlsPluginOptions;

export interface MapEventPayloads {
  click: { lng: number; lat: number };
  "move-end": { lng: number; lat: number };
  "zoom-end": { zoom: number };
  "tiles-loaded": undefined;
  locate: LocateResult;
  "locate-error": MapError;
  "fullscreen-change": MapFullscreenChangeEvent;
}

export type MapEventName = keyof MapEventPayloads;

export type MapVendor = VendorId;
export type MapCoordinateType = CoordinateSystem;

export type MapPoiKey =
  | "longitude"
  | "latitude"
  | "address"
  | "name"
  | "province"
  | "city"
  | "adcode"
  | "countryCode"
  | "country";

export type MapFieldNames = Partial<Record<MapPoiKey, string>>;

export type MapSelectPopupProps = Record<string, any>;

export type MapValue = Record<string, any>;
export type MapModelValue = MapValue | null;

export interface MapSuggestion extends Record<string, any> {
  id?: string;
  name?: string;
  address?: string;
  longitude?: number;
  latitude?: number;
  province?: string;
  city?: string;
  district?: string;
  adcode?: string;
  countryCode?: string;
  country?: string;
  needsDetail?: boolean;
  raw?: unknown;
}

export interface MapSearchContext {
  signal: AbortSignal;
  center?: [number, number];
}

export type MapSearchLoader = (
  query: string,
  context: MapSearchContext,
) => readonly MapSuggestion[] | Promise<readonly MapSuggestion[]>;

export interface MapGeocoderContext {
  signal: AbortSignal;
}

export type MapGeocoderHandler = (
  longitude: number,
  latitude: number,
  context: MapGeocoderContext,
) =>
  | Partial<GeocodeResult>
  | Record<string, any>
  | null
  | undefined
  | Promise<Partial<GeocodeResult> | Record<string, any> | null | undefined>;

export type MapLoadErrorSource = "sdk" | "search" | "geocoder" | "locate";

export type MapPhase = "idle" | "loading" | "ready" | "error";

export interface MapStatus {
  phase: MapPhase;
  vendor?: MapVendor;
  error?: unknown;
  duration?: number;
}

export interface MapSelectReadSlotProps {
  value: MapModelValue;
  text: string;
  address: string;
  name: string;
  coordinates?: [number, number];
}

export interface MapExpose {
  getMap: () => CoreMapInstance | undefined;
  retry: () => Promise<void>;
  locate: () => Promise<void>;
}

export type MapInstance = MapExpose;

export interface MapSelectExpose {
  focus: () => void;
  blur: () => void;
  open: () => void;
  close: () => void;
}

export type MapSelectInstance = MapSelectExpose;

export interface MapProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "onError" | "onClick" | "defaultValue"> {
  value?: MapModelValue;
  defaultValue?: MapModelValue;
  vendor?: MapVendor;
  provider?: MapProvider;
  apiKey?: string;
  securityJsCode?: string;
  serviceHost?: string;
  mapId?: string;
  sdkUrl?: string;
  plugins?: string[];
  language?: string;
  region?: string;
  coordinateType?: CoordinateSystem;
  adcodeResolver?: AdcodeResolver;
  locator?: Locator;
  loader?: MapLoaderOptions;
  search?: MapSearchLoader;
  geocoder?: MapGeocoderHandler;
  searchDelay?: number;
  fields?: readonly MapPoiKey[];
  fieldNames?: MapFieldNames;
  center?: [number, number];
  zoom?: number;
  searchable?: boolean;
  showName?: boolean;
  controls?: boolean | MapControlsConfig;
  showEditButton?: boolean;
  showTips?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  popupContainer?: PopupContainer;
  onChange?: (scopedValue: MapModelValue, fullValue: MapValue) => void;
  onInit?: (initialValue: MapValue, completedValue: MapValue) => void;
  onStatusChange?: (status: MapStatus) => void;
  onSearch?: (query: string) => void;
  onLoadError?: (error: unknown, source: MapLoadErrorSource) => void;
  onClick?: (payload: MapEventPayloads["click"]) => void;
  onMoveEnd?: (payload: MapEventPayloads["move-end"]) => void;
  onZoomEnd?: (payload: MapEventPayloads["zoom-end"]) => void;
  onTilesLoaded?: () => void;
  onLocate?: (payload: LocateResult) => void;
  onLocateError?: (error: MapError) => void;
  onFullscreenChange?: (payload: MapFullscreenChangeEvent) => void;
}

export interface MapSelectProps extends Omit<MapProps, "onFocus" | "onBlur" | "prefix"> {
  size?: ComponentSize;
  variant?: FieldDecoratorVariant;
  status?: SemanticStatus;
  placeholder?: string;
  clearable?: boolean;
  emptyValue?: MapModelValue | (() => MapModelValue);
  emptyValues?: readonly unknown[];
  emptyText?: string;
  readPretty?: boolean;
  editMode?: "direct" | "popup";
  loading?: boolean;
  loadingMode?: FieldDecoratorLoadingProps["loadingMode"];
  beforeCommit?: CommitGuard<MapModelValue>;
  open?: boolean;
  defaultOpen?: boolean;
  mapStyle?: CSSProperties;
  popupProps?: MapSelectPopupProps;
  name?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  loadingIcon?: ReactNode;
  renderClearIcon?: () => ReactNode;
  renderRead?: (scope: MapSelectReadSlotProps) => ReactNode;
  onOpenChange?: (open: boolean) => void;
  onClear?: () => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
}

export type MapSelectSlots = Pick<
  MapSelectProps,
  "prefix" | "suffix" | "loadingIcon" | "renderClearIcon" | "renderRead"
>;
export type MapEmits = Pick<
  MapProps,
  | "onChange"
  | "onInit"
  | "onStatusChange"
  | "onSearch"
  | "onLoadError"
  | "onClick"
  | "onMoveEnd"
  | "onZoomEnd"
  | "onTilesLoaded"
  | "onLocate"
  | "onLocateError"
  | "onFullscreenChange"
>;
export type MapSelectEmits = MapEmits &
  Pick<MapSelectProps, "onOpenChange" | "onClear" | "onFocus" | "onBlur">;
