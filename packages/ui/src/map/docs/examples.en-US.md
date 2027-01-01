Multi-vendor map picker components powered by `@sparknest/map-core`, supporting AMap, QQMap (2D), QQMap GL (WebGL `TMap`), Google Maps, and Baidu MapGL. Zero embedded secrets and zero hardcoded endpoints—keys, search loaders, and reverse geocoders are explicitly injected via `setPropsDefaults` or instance props.

## Basic Examples

### Local Debug SDK Key Configuration

Reads `.env.development.local` first, falls back to `localStorage`, and automatically syncs the configured vendor and key to all demos on this page via `Map.setPropsDefaults` (falling back to keyless local mode when unconfigured). Note: 2D `qqmap` works with a standard JSAPI key, whereas `qqmapgl`'s built-in `TMap.service` requires enabling "WebServiceAPI (Domain Whitelist)" for the key in Tencent LBS Console or passing custom `search` / `geocoder` functions.

<demo src="../example/demos/SdkConfig.en-US.tsx"></demo>

### Basic Usage

Runs in local picker mode without an SDK key. Clicking buttons replaces the controlled location object immutably.

<demo src="../example/demos/Basic.en-US.tsx"></demo>

### Sheet Picker & Async Search

Mobile `MapSelect` defaults to the borderless `FieldReference` row trigger (`editMode="direct"` switches to a bordered `FieldDecorator` trigger) and opens a standard bottom `Popup` + `EditorPanel` sheet picker with draft isolation; when no location is selected, the center POI bubble shows "Please select" and the confirm button stays disabled until a location is picked; when `clearable` is enabled and a value or draft exists, a Clear button is shown in the sheet footer; provide `(query, { signal })` search loaders and reverse geocoders for async search, request cancellation, and coordinate backfill.

<demo src="../example/demos/Picker.en-US.tsx"></demo>

## Content & Presentation

### Native SDK Overlays

Once the map reaches `ready`, call `@sparknest/map-core` v1.3 handle methods (`addMarker`, `addMarkerLayer`, `addPolyline`, `addPolygon`, `addCircle`, `addInfoWindow`) directly on `getMap()` with plain coordinate tuples (zero `new LngLat()` wrappers), and call `.remove()` to clean up on unmount.

<demo src="../example/demos/Overlays.en-US.tsx"></demo>

## Data & Options

### Field Names & Scope Mapping

Map the 9 standard POI keys (including `province`) to custom business field names with `fieldNames`, and limit synchronized fields via `fields` while preserving unrelated fields on your object.

<demo src="../example/demos/FieldAlias.en-US.tsx"></demo>

## Appearance & States

### Form States & Read Mode

`MapSelect` shares the standard form field contract with `PeopleSelect`: `outline` / `filled` / `standard` variants, `disabled`, `readOnly`, `readPretty`, `emptyValue`, `emptyText`, and `renderRead`.

<demo src="../example/demos/FormStates.en-US.tsx"></demo>

### Edit Mode Switching

Dynamically toggle `MapSelect`'s `editMode` (`direct` / `popup`) and read-pretty presentation alongside inline `Map` editable / `readOnly` / `disabled` states and the `showEditButton` address fine-tuning toggle.

<demo src="../example/demos/EditMode.en-US.tsx"></demo>
