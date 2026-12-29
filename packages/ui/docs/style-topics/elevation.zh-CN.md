组件库提供 25 级阴影海拔工具类（`mp-elevation--0` … `mp-elevation--24`），用于表现浮层、卡片与工作区表面的立体纵深感。桌面端 Cedar 对应 `c-elevation--0` … `c-elevation--24`。

### 引入样式

海拔样式随全量样式或语义工具类样式一并提供：

```ts
import "@maple-design/ui-react/style";
// 或仅加载工具类入口
import "@maple-design/ui-react/utilities/style";
```

### 基本用法

阴影程度划分为 `0–24` 共 25 个等级，数值越大海拔越高、投影扩散越明显。结合 `<ThemeProvider>` 切换亮色或暗色主题时，表面底色（如 `--mp-sys-color-surface-default` / `--mp-paper-background-color`）会自动联动适配：

```tsx
import { Space } from "@maple-design/ui-react/space";
import "@maple-design/ui-react/style";

export function ElevationGrid() {
  return (
    <Space wrap size={[24, 16]} justify="space-between">
      {Array.from({ length: 25 }, (_, level) => (
        <div
          key={level}
          className={`mp-elevation--${level}`}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: 88,
            height: 88,
            borderRadius: 4,
            background: "var(--mp-paper-background-color)",
          }}
        >
          {level}
        </div>
      ))}
    </Space>
  );
}
```
