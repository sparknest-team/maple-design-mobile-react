基于 `@sparknest/map-core` 多厂商适配内核构建的地图选点组件，统一支持 AMap（高德）、QQMap（腾讯 2D）、QQMap GL（腾讯 WebGL `TMap`）、Google Maps 与 Baidu MapGL。组件内零内置密钥、零硬编码网关地址；厂商密钥、搜索与逆地理服务全部由应用通过 `setPropsDefaults` 或实例属性显式注入。

## 基础示例

### 本地调试密钥配置

优先读取 `.env.development.local`，未配置时回退 `localStorage` 并通过 `Map.setPropsDefaults` 自动同步至本页全部示例（未配置密钥时各示例自动回退本地无密钥演示模式）。注意：腾讯 2D（`qqmap`）默认直通内置检索与逆地理，而腾讯 GL（`qqmapgl`）内置 `TMap.service` 需在腾讯控制台为该 Key 额外勾选「WebServiceAPI（域名白名单）」，或传入业务 `search` / `geocoder` 函数替换。

<demo src="../example/demos/SdkConfig.zh-CN.tsx"></demo>

### 基础用法

无需密钥即可运行本地位置模型示例。点击按钮更新受控位置对象；组件不原地修改外部传入的引用。

<demo src="../example/demos/Basic.zh-CN.tsx"></demo>

### 弹窗选点与异步检索

移动端 `MapSelect` 默认使用无边框 `FieldReference` 参考行触发器（`editMode="direct"` 时切换为 `FieldDecorator` 边框触发器），点击后打开标准底部 `Popup` + `EditorPanel` 抽屉选点面板，编辑期间隔离草稿；未选择地址时地图中心气泡显示「请选择」，确认按钮保持禁用直至用户完成选点；开启 `clearable` 且存在已选值或草稿时，弹层底部提供「清空」按钮；传入 `(query, { signal })` 搜索函数与逆地理处理器即可完成异步检索、取消过期请求和坐标回填。

<demo src="../example/demos/Picker.zh-CN.tsx"></demo>

## 内容与展示

### 原生 SDK 覆盖物扩展

地图进入 `ready` 状态后，可通过实例方法 `getMap()` 直接调用 `@sparknest/map-core` v1.3 统一句柄接口 `addMarker`、`addMarkerLayer`、`addPolyline`、`addPolygon`、`addCircle` 与 `addInfoWindow` 绘制业务覆盖物（纯坐标输入，零 `new LngLat()` 包装），并在卸载时调用 `.remove()` 销毁。

<demo src="../example/demos/Overlays.zh-CN.tsx"></demo>

## 数据与选项

### 字段别名与范围映射

通过 `fieldNames` 将 9 个标准 POI 字段（含 `province`）映射为业务字段名，`fields` 控制参与同步的字段子集；仅传入坐标时自动调用逆地理补全缺失字段，并保留业务对象上的非地图属性。

<demo src="../example/demos/FieldAlias.zh-CN.tsx"></demo>

## 外观与状态

### 表单状态与阅读态

`MapSelect` 与 `PeopleSelect` 共享同一套表单状态协议：支持 `outline` / `filled` / `standard` 外观变体、`disabled`、`readOnly`、`readPretty`、`emptyValue`、`emptyText` 与自定义 `renderRead`。

<demo src="../example/demos/FormStates.zh-CN.tsx"></demo>

### 编辑模式切换

支持在运行期动态切换 `MapSelect` 的 `editMode`（`direct` / `popup`）与阅读态，以及内联 `Map` 的可编辑 / 只读（`readOnly`）/ 禁用（`disabled`）状态与地址微调按钮（`showEditButton`）。

<demo src="../example/demos/EditMode.zh-CN.tsx"></demo>
