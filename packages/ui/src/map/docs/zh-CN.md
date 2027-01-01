# Map 地图

基于 `@sparknest/map-core` 多厂商适配内核构建的地图选点组件，统一支持 AMap（高德）、QQMap（腾讯 2D）、QQMap GL（腾讯 WebGL `TMap`）、Google Maps 与 Baidu MapGL。组件内零内置密钥、零硬编码网关地址；厂商密钥、搜索与逆地理服务全部由应用通过 `setPropsDefaults` 或实例属性显式注入。

## 全局默认属性与局部覆盖

```tsx
import { Map, MapSelect, type MapProps, type MapSelectProps } from "@maple-design/ui-react";

const mapDefaults = {
  vendor: "amap",
  apiKey: import.meta.env.VITE_AMAP_KEY,
  securityJsCode: import.meta.env.VITE_AMAP_SECURITY_CODE,
  search: (query, { signal, center }) => gisService.searchPlaces(query, { signal, center }),
  geocoder: (lng, lat, { signal }) => gisService.reverseGeocode(lng, lat, { signal }),
} satisfies MapProps;

Map.setPropsDefaults(mapDefaults);
MapSelect.setPropsDefaults({
  ...mapDefaults,
  showName: true,
} satisfies MapSelectProps);
```

```tsx
export function LocationFields({ location, onChange, googleKey, searchOverseasPlaces }: any) {
  return (
    <MpSpace direction="column">
      <MpMapSelect value={location} onChange={onChange} />
      <MpMapSelect
        value={location}
        onChange={onChange}
        vendor="google"
        apiKey={googleKey}
        search={searchOverseasPlaces}
      />
    </MpSpace>
  );
}
```

局部属性优先于 `setPropsDefaults` 全局默认。未配置 `apiKey` 时组件运行在本地选点模式，不发起外部 SDK 脚本加载或浏览器定位请求；提供自定义 `search` / `geocoder` 函数时仍可在无底图环境下完成检索、选点与表单回填。

- [交互示例](./examples.zh-CN.md)
- [API 参考](./api.zh-CN.md)
