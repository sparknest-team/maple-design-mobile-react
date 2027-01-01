## API

从 `@maple-design/ui-react` 或 `@maple-design/ui-react/map` 导入 `Map`、`MapSelect` 及 `createAdcodeResolver`。样式入口为 `@maple-design/ui-react/map/style`。

### Map Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `MapValue \| null` | `undefined` | 受控位置对象；组件不原地修改传入对象。 |
| `defaultValue` | `MapValue \| null` | `undefined` | 非受控初始位置对象，仅创建时读取。 |
| `vendor` | `MapProps['vendor']` | `'amap'` | 地图厂商：`'amap' \| 'qqmap' \| 'qqmapgl' \| 'google' \| 'bmapgl'`（`qqmap` 为轻量 2D；`qqmapgl` 为 WebGL `TMap`，内置 `TMap.service` 需在腾讯控制台勾选「WebServiceAPI（域名白名单）」或由 `search` / `geocoder` 函数替换）。 |
| `apiKey` | `string` | `undefined` | 厂商 JSAPI 密钥；未配置时运行在本地选点模式。 |
| `securityJsCode` | `string` | `undefined` | 高德 JSAPI 开发态安全密钥（生产推荐改用 `serviceHost` Nginx 代理模式）。 |
| `serviceHost` | `string` | `undefined` | 高德官方推荐的 `serviceHost` Nginx 代理地址，避免在前端暴露 `securityJsCode`。 |
| `mapId` | `string` | `'DEMO_MAP_ID'` | Google Maps `AdvancedMarkerElement` 所需 `mapId`（未显式传入时默认 `'DEMO_MAP_ID'`）。 |
| `sdkUrl` | `string` | `undefined` | 自定义厂商 SDK 脚本加载地址。 |
| `plugins` | `string[]` | `undefined` | 附加扩展插件 / `libraries` 列表（与各厂商默认内置插件并集去重，支持 `amap` / `qqmap` / `qqmapgl` / `google`；按内容值签名比对，JSX 内联数组不会触发地图重建）。 |
| `language` | `string` | `undefined` | SDK 语言设置（如 `'zh-CN'`、`'en-US'`；用于 Google Maps 等海外多语言场景）。 |
| `region` | `string` | `undefined` | SDK 区域偏置（如 `'CN'`、`'US'`）。 |
| `coordinateType` | `MapProps['coordinateType']` | 跟随厂商默认 | 对外交互坐标系：`'wgs84' \| 'gcj02' \| 'bd09'`（`google` 默认 `'wgs84'`，其余默认 `'gcj02'`，边界自动双向转换）。 |
| `adcodeResolver` | `AdcodeResolver` | `undefined` | 6 位行政区划码补齐函数；可通过 `createAdcodeResolver(regionTree)` 注入省市区级联树或按需接入 `@sparknest/area-data`。 |
| `locator` | `Locator` | 浏览器 Geolocation | 可插拔定位器，便于接入微信 JS-SDK、小程序 WebView 或混合 App 原生定位桥（返回原始坐标可附带 `coordinateType` 自动转换）。 |
| `loader` | `MapLoaderOptions` | `undefined` | SDK 加载超时、轮询间隔、重试与 CSP `nonce` 配置（按标量值签名比对，JSX 内联对象不会触发地图重建）。 |
| `provider` | `MapProvider` | `undefined` | 自定义 `@sparknest/map-core` v1.3 `MapProvider` 驱动，便于接入第三方引擎（如 MapLibre / Leaflet）、SSR 或测试替身。 |
| `search` | `MapProps['search']` | `undefined` | `(query, { signal, center })` 异步地点检索函数；缺省回退已加载厂商 JSAPI 内置检索。 |
| `geocoder` | `MapProps['geocoder']` | `undefined` | `(longitude, latitude, { signal })` 异步逆地理函数；缺省回退已加载厂商 JSAPI 内置逆地理。 |
| `searchDelay` | `number` | `300` | 搜索输入防抖毫秒数。 |
| `fields` | `readonly MapPoiKey[]` | 全部 9 字段 | 参与读取与提交的 POI 字段集合。 |
| `fieldNames` | `MapFieldNames` | 同名映射 | 标准 POI 字段到业务对象属性名的映射。 |
| `center` | `[number, number]` | `undefined` | 地图视口中心 `[lng, lat]`（未绑定有效坐标值时作为初始中心，运行期更新时自动平移视口）。 |
| `zoom` | `number` | `15` | 地图视口缩放级别（初始默认 `15`，运行期更新时自动同步缩放）。 |
| `searchable` | `boolean` | `true` | 是否显示内置搜索框；支持直接输入 `"lng,lat"` 坐标定位。 |
| `showName` | `boolean` | `true` | 是否在悬浮深色胶囊 POI 卡片中展示地点名称。 |
| `controls` | `boolean \| ControlsPluginOptions` | `true` | `@sparknest/map-core/controls` 毛玻璃胶囊控制器配置（默认开启右下角 `locate` 定位 + `zoom` 缩放，支持按需开启 `scale` 比例尺与 `fullscreen` 全屏，组件内部将中立变量 `--sparknest-map-control-*` 桥接至 `--mp-sys-*`；设为 `false` 全部隐藏）。 |
| `showEditButton` | `boolean` | `false` | 是否显示地址微调编辑按钮。 |
| `showTips` | `boolean` | `true` | 是否显示顶部选点提示条。 |
| `disabled` | `boolean` | `undefined` | 禁用交互；未设置时继承 `FormItem` / `Form`。 |
| `readOnly` | `boolean` | `undefined` | 只读状态；未设置时继承 `FormItem` / `Form`。 |
| `popupContainer` | `PopupContainer` | `undefined` | 地址微调浮层挂载容器。 |

### Map Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(scopedValue: MapValue \| null, fullValue: MapValue) => void` | 位置变更通知。 |
| `onInit` | `(initialValue: MapValue, completedValue: MapValue) => void` | 地图初始化及初始字段补全完成通知。 |
| `onStatusChange` | `(status: MapStatus) => void` | 地图引擎状态变化（`idle` / `loading` / `ready` / `error`）。 |
| `onSearch` | `(query: string) => void` | 搜索词输入变化通知。 |
| `onLoadError` | `(error: unknown, source: MapLoadErrorSource) => void` | SDK 加载、搜索、逆地理或定位失败通知。 |
| `onClick` | `(payload: { lng: number; lat: number }) => void` | 地图点击事件。 |
| `onMoveEnd` | `(payload: { lng: number; lat: number }) => void` | 地图拖动结束事件。 |
| `onZoomEnd` | `(payload: { zoom: number }) => void` | 地图缩放结束事件。 |
| `onTilesLoaded` | `() => void` | 地图瓦片加载完成事件。 |
| `onLocate` | `(payload: LocateResult) => void` | 定位成功并居中后触发（自动同步当前 `coordinateType` 并执行逆地理回填）。 |
| `onLocateError` | `(error: MapError) => void` | 定位失败通知（标准 `MapError` 错误码：`LOCATE_PERMISSION_DENIED` / `LOCATE_UNAVAILABLE` / `LOCATE_TIMEOUT` / `LOCATE_UNSUPPORTED`）。 |
| `onFullscreenChange` | `(payload: MapFullscreenChangeEvent) => void` | 地图全屏控件状态切换通知。 |

### Map Methods

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `getMap()` | `CoreMapInstance \| undefined` | 获取底层 `@sparknest/map-core` v1.3 `MapInstance`（直挂 `addMarker` / `addMarkerLayer` / `addPolyline` / `addPolygon` / `addCircle` / `addInfoWindow` / `setCamera` / `fitBounds` / `search` / `resolvePoiDetail` / `reverseGeocode` / `locate` / `use` / `getNativeInstance` 等方法）。 |
| `retry()` | `Promise<void>` | 引擎加载失败后手动重试初始化。 |
| `locate()` | `Promise<void>` | 触发当前位置定位（走可插拔 `locator` 或浏览器 Geolocation）。 |

### MapSelect Props

除继承 `Map` 的数据、视口（`center` / `zoom`）与引擎属性（未显式传入时自动继承 `Map.setPropsDefaults` 默认配置）外，还支持标准表单字段属性：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `ComponentSize` | `'md'` | 控件尺寸：`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`，省略时继承表单。 |
| `variant` | `FieldDecoratorVariant` | `'outline'` | 外观变体：`'outline' \| 'filled' \| 'standard'`，省略时继承 `InputGroup`。 |
| `status` | `SemanticStatus` | `undefined` | 语义状态色，省略时继承 `FormItem` / `Form`。 |
| `placeholder` | `string` | `undefined` | 触发器占位文案。 |
| `clearable` | `boolean` | `false` | 是否允许清空已选位置。 |
| `emptyValue` | `MapValue \| null \| (() => MapValue \| null)` | `undefined` | 清空时提交的值；默认将 `fields` 内字段置为 `undefined`，可设为 `null`。 |
| `emptyValues` | `readonly unknown[]` | `undefined` | 空值判定列表，优先级高于 `FormItem` / `Form`。 |
| `emptyText` | `string` | `undefined` | 阅读态空值占位文案（默认回退 `'-'`）。 |
| `readPretty` | `boolean` | `undefined` | 纯阅读展示态，省略时继承表单。 |
| `editMode` | `'direct' \| 'popup'` | `'popup'` | 编辑触发模式，省略时继承表单（默认 `popup` 展示无边框参考行与右侧箭头，`direct` 展示表单边框触发器）。 |
| `loading` | `boolean` | `false` | 字段等待态。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 字段加载指示样式。 |
| `beforeCommit` | `CommitGuard<MapValue \| null>` | `undefined` | 弹层确认提交前的异步/同步守卫钩子。 |
| `open` | `boolean` | `undefined` | 受控底部选点弹层开关状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控底部选点弹层初始开关状态。 |
| `popupContainer` | `PopupContainer` | `undefined` | 选点底部弹层挂载容器（优先于 `popupProps.popupContainer`）。 |
| `mapStyle` | `CSSProperties` | `{ height: '56vh' }` | 弹层内地图容器内联样式。 |
| `popupProps` | `MapSelectPopupProps` | `undefined` | 透传给内部 `Popup` 抽屉的外观配置（如 `{ round: true, closeOnClickOverlay: false }`）；`open`、`onOpenChange` 等受控生命周期属性由组件内部接管。 |
| `name` | `string` | `undefined` | 原生隐藏表单域 `name`。 |

### MapSelect Events

继承 `Map Events` 全部事件，并额外提供：

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 底部选点弹层打开/关闭状态变化通知。 |
| `onClear` | `() => void` | 点击清空按钮通知。 |
| `onFocus` / `onBlur` | `(event: FocusEvent<HTMLElement>) => void` | 触发器聚焦/失焦通知。 |

### MapSelect Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderRead` | `(scope: MapSelectReadSlotProps) => ReactNode` | `readPretty` 下的自定义阅读渲染。 |
| `prefix` / `suffix` | `ReactNode` | 触发器前后缀内容。 |
| `renderClearIcon` / `loadingIcon` | `() => ReactNode` / `ReactNode` | 自定义清空与加载图标。 |

### MapSelect Methods

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `focus()` / `blur()` | `void` | 聚焦或失焦触发器。 |
| `open()` / `close()` | `void` | 打开或关闭底部选点弹层。 |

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

// 单属性回调与枚举类型请通过属性索引访问（如 MapProps['vendor'] / MapProps['geocoder'] / MapProps['search']）
// 底层引擎类型（MapProvider / ControlsPluginOptions / LocateResult / MapError 等）请直接从 @sparknest/map-core（或 /controls）导入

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

与 `@maple-design/ui-vue` 完全共享 `--mp-map-*` 设计变量体系，并在 `&__viewport` 内将控件插件中立变量 `--sparknest-map-control-*` 桥接至 `--mp-sys-*`（详见 `packages/ui/src/map/style/token.less` 与 `style/index.less`）。
