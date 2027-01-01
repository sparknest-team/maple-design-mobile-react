## API

Import `Map`, `MapSelect`, and `createAdcodeResolver` from `@maple-design/ui-react` or `@maple-design/ui-react/map`. Styles are imported from `@maple-design/ui-react/map/style`.

### Map Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `MapValue \| null` | `undefined` | Controlled location object; never mutated in place. |
| `defaultValue` | `MapValue \| null` | `undefined` | Uncontrolled initial location read once on mount. |
| `vendor` | `MapProps['vendor']` | `'amap'` | Map vendor: `'amap' \| 'qqmap' \| 'qqmapgl' \| 'google' \| 'bmapgl'` (`qqmap` is lightweight 2D; `qqmapgl` is WebGL `TMap` whose built-in `TMap.service` requires enabling "WebServiceAPI (Domain Whitelist)" in Tencent LBS Console or custom `search` / `geocoder` functions). |
| `apiKey` | `string` | `undefined` | Vendor JSAPI key; runs in local picker mode when omitted. |
| `securityJsCode` | `string` | `undefined` | AMap JSAPI development security code (prefer `serviceHost` Nginx proxy in production). |
| `serviceHost` | `string` | `undefined` | AMap-recommended `serviceHost` Nginx proxy URL to avoid exposing `securityJsCode` in the browser. |
| `mapId` | `string` | `'DEMO_MAP_ID'` | Google Maps `mapId` for `AdvancedMarkerElement` (defaults to `'DEMO_MAP_ID'`). |
| `sdkUrl` | `string` | `undefined` | Custom vendor SDK script URL. |
| `plugins` | `string[]` | `undefined` | Additional SDK plugins / `libraries` merged additively with built-in defaults (`amap` / `qqmap` / `qqmapgl` / `google`; compared by value signature so inline arrays do not recreate the map). |
| `language` | `string` | `undefined` | SDK language setting (e.g. `'zh-CN'`, `'en-US'`). |
| `region` | `string` | `undefined` | SDK region bias (e.g. `'CN'`, `'US'`). |
| `coordinateType` | `MapProps['coordinateType']` | Vendor default | External coordinate system: `'wgs84' \| 'gcj02' \| 'bd09'` (`google` defaults to `'wgs84'`, others to `'gcj02'`). |
| `adcodeResolver` | `AdcodeResolver` | `undefined` | 6-digit China division adcode fallback resolver (use `createAdcodeResolver(regionTree)` or `@sparknest/area-data`). |
| `locator` | `Locator` | Browser Geolocation | Pluggable geolocation adapter for WeChat JS-SDK, MiniProgram WebView, or hybrid App bridges (raw position may include `coordinateType`). |
| `loader` | `MapLoaderOptions` | `undefined` | SDK loader timeout, polling, retry, and CSP `nonce` options (compared by value signature so inline objects do not recreate the map). |
| `provider` | `MapProvider` | `undefined` | Custom `@sparknest/map-core` v1.3 `MapProvider` driver for third-party engines (e.g. MapLibre / Leaflet), SSR, or test doubles. |
| `search` | `MapProps['search']` | `undefined` | `(query, { signal, center })` async place search loader; falls back to vendor JSAPI search when omitted. |
| `geocoder` | `MapProps['geocoder']` | `undefined` | `(longitude, latitude, { signal })` async reverse geocoder; falls back to vendor JSAPI geocoder when omitted. |
| `searchDelay` | `number` | `300` | Debounce delay in milliseconds for search input. |
| `fields` | `readonly MapPoiKey[]` | All 9 keys | Subset of POI fields read and committed by the component. |
| `fieldNames` | `MapFieldNames` | Identity | Maps standard POI keys to business object property names. |
| `center` | `[number, number]` | `undefined` | Map viewport center `[lng, lat]` (used as initial center when value has no coordinates, and pans viewport when updated). |
| `zoom` | `number` | `15` | Map viewport zoom level (defaults to `15` and syncs when updated). |
| `searchable` | `boolean` | `true` | Shows the built-in search input (supports direct `"lng,lat"` entry). |
| `showName` | `boolean` | `true` | Shows the POI name inside the floating dark capsule card. |
| `controls` | `boolean \| ControlsPluginOptions` | `true` | `@sparknest/map-core/controls` Glass Pill controls configuration (enables bottom-right `locate` + `zoom` by default, with optional `scale` and `fullscreen`; bridges neutral `--sparknest-map-control-*` variables to `--mp-sys-*` inside `&__viewport`; pass `false` to hide all controls). |
| `showEditButton` | `boolean` | `false` | Shows the address fine-tuning edit button. |
| `showTips` | `boolean` | `true` | Shows the top map guidance tip bar. |
| `disabled` | `boolean` | `undefined` | Disables interaction; inherits `FormItem` / `Form` when omitted. |
| `readOnly` | `boolean` | `undefined` | Read-only state; inherits `FormItem` / `Form` when omitted. |
| `popupContainer` | `PopupContainer` | `undefined` | Mount container for the address edit dialog. |

### Map Events

| Event | Signature | Description |
| --- | --- | --- |
| `onChange` | `(scopedValue: MapValue \| null, fullValue: MapValue) => void` | Fires when the committed location changes. |
| `onInit` | `(initialValue: MapValue, completedValue: MapValue) => void` | Fires after initialization and initial field backfill complete. |
| `onStatusChange` | `(status: MapStatus) => void` | Fires when engine phase changes (`idle` / `loading` / `ready` / `error`). |
| `onSearch` | `(query: string) => void` | Fires when search input changes. |
| `onLoadError` | `(error: unknown, source: MapLoadErrorSource) => void` | Fires when SDK loading, search, geocoding, or geolocation fails. |
| `onClick` | `(payload: { lng: number; lat: number }) => void` | Fires when the map canvas is clicked. |
| `onMoveEnd` | `(payload: { lng: number; lat: number }) => void` | Fires when map panning finishes. |
| `onZoomEnd` | `(payload: { zoom: number }) => void` | Fires when map zooming finishes. |
| `onTilesLoaded` | `() => void` | Fires when map tiles finish loading. |
| `onLocate` | `(payload: LocateResult) => void` | Fires after geolocation succeeds, centers the map, and runs reverse-geocoding backfill. |
| `onLocateError` | `(error: MapError) => void` | Fires when geolocation fails (standardized `MapError` codes: `LOCATE_PERMISSION_DENIED` / `LOCATE_UNAVAILABLE` / `TIMEOUT` / `UNSUPPORTED`). |
| `onFullscreenChange` | `(payload: MapFullscreenChangeEvent) => void` | Fires when the map fullscreen control state changes. |

### Map Methods

| Method | Return | Description |
| --- | --- | --- |
| `getMap()` | `CoreMapInstance \| undefined` | Returns the underlying `@sparknest/map-core` v1.3 `MapInstance` (`addMarker` / `addMarkerLayer` / `addPolyline` / `addPolygon` / `addCircle` / `addInfoWindow` / `setCamera` / `fitBounds` / `search` / `resolvePoiDetail` / `reverseGeocode` / `locate` / `use` / `getNativeInstance`, etc.). |
| `retry()` | `Promise<void>` | Retries SDK initialization after failure. |
| `locate()` | `Promise<void>` | Triggers geolocation via the pluggable `locator` or browser Geolocation. |

### MapSelect Props

Inherits `Map` data, viewport (`center` / `zoom`), and engine props (omitted props automatically inherit `Map.setPropsDefaults`) and adds standard form field props:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `ComponentSize` | `'md'` | Control size (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`), inherits form when omitted. |
| `variant` | `FieldDecoratorVariant` | `'outline'` | Visual variant (`'outline' \| 'filled' \| 'standard'`), inherits `InputGroup` when omitted. |
| `status` | `SemanticStatus` | `undefined` | Semantic status, inherits `FormItem` / `Form` when omitted. |
| `placeholder` | `string` | `undefined` | Trigger placeholder text. |
| `clearable` | `boolean` | `false` | Allows clearing the selected location. |
| `emptyValue` | `MapValue \| null \| (() => MapValue \| null)` | `undefined` | Value emitted on clear; defaults to clearing `fields` to `undefined` and accepts `null`. |
| `emptyValues` | `readonly unknown[]` | `undefined` | Values considered empty; takes precedence over `FormItem` / `Form`. |
| `emptyText` | `string` | `undefined` | Placeholder text in `readPretty` mode when empty (falls back to `'-'`). |
| `readPretty` | `boolean` | `undefined` | Pure read presentation; inherits form when omitted. |
| `editMode` | `'direct' \| 'popup'` | `'popup'` | Edit trigger mode; inherits form when omitted (defaults to `popup` borderless reference row with right arrow, while `direct` renders a bordered field trigger). |
| `loading` | `boolean` | `false` | Field loading state. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Field loading indicator style. |
| `beforeCommit` | `CommitGuard<MapValue \| null>` | `undefined` | Sync/async guard invoked before confirming sheet selection. |
| `open` | `boolean` | `undefined` | Controlled bottom picker sheet visibility. |
| `defaultOpen` | `boolean` | `false` | Uncontrolled initial bottom picker sheet visibility. |
| `popupContainer` | `PopupContainer` | `undefined` | Mount container for the bottom picker sheet (takes precedence over `popupProps.popupContainer`). |
| `mapStyle` | `CSSProperties` | `{ height: '56vh' }` | Inline styles applied to the inner map container. |
| `popupProps` | `MapSelectPopupProps` | `undefined` | Additional props passed through to the internal `Popup` sheet (e.g. `{ round: true, closeOnClickOverlay: false }`); lifecycle props (`open`, `onOpenChange`) are owned by `MapSelect`. |
| `name` | `string` | `undefined` | Native hidden input `name`. |

### MapSelect Events

Inherits all `Map Events` and adds:

| Event | Signature | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fires when the bottom picker sheet opens or closes. |
| `onClear` | `() => void` | Fires when the clear action is triggered. |
| `onFocus` / `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | Fires when the field trigger gains or loses focus. |

### MapSelect Slots

| Prop | Type | Description |
| --- | --- | --- |
| `renderRead` | `(scope: MapSelectReadSlotProps) => ReactNode` | Custom read renderer in `readPretty` mode. |
| `prefix` / `suffix` | `ReactNode` | Trigger prefix and suffix content. |
| `renderClearIcon` / `loadingIcon` | `() => ReactNode` / `ReactNode` | Custom clear and loading icons. |

### MapSelect Methods

| Method | Return | Description |
| --- | --- | --- |
| `focus()` / `blur()` | `void` | Focuses or blurs the trigger. |
| `open()` / `close()` | `void` | Opens or closes the bottom picker sheet. |

## Types

### MapPoiKey & MapValue

```ts
import {
  Map,
  MapView,
  MapSelect,
  createAdcodeResolver,
  type MapProps,
  type MapInstance,
  type MapExpose,
  type MapEmits,
  type MapSelectProps,
  type MapSelectInstance,
  type MapSelectExpose,
  type MapSelectEmits,
  type MapSelectSlots,
  type MapSelectReadSlotProps,
  type MapSelectPopupProps,
  type MapPoiKey,
  type MapFieldNames,
  type MapValue,
  type MapSuggestion,
  type MapStatus,
  type MapPhase,
  type MapLoadErrorSource,
} from "@maple-design/ui-react";

// Access single-prop callback/union types via indexed access (e.g. MapProps['vendor'] / MapProps['geocoder'] / MapProps['search'])
// Import underlying engine types (MapProvider / ControlsPluginOptions / LocateResult / MapError, etc.) directly from @sparknest/map-core (or /controls)

type MapPoiKey =
  | "longitude"
  | "latitude"
  | "address"
  | "name"
  | "province"
  | "city"
  | "adcode"
  | "countryCode"
  | "country";
```

## CSS Variables

Shares the `--mp-map-*` CSS custom property system with `@maple-design/ui-vue`, bridging neutral `--sparknest-map-control-*` control variables to `--mp-sys-*` inside `&__viewport` (see `packages/ui/src/map/style/token.less` and `style/index.less`).
