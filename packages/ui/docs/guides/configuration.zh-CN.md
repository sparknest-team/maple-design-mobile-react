## 全局设置组件默认属性

每个声明式组件均提供静态方法 `setPropsDefaults`，用于统一修改调用之后新渲染实例的默认属性值。请在应用入口渲染（`createRoot(...).render(...)`）之前调用：

```tsx
import { Button } from "@maple-design/ui-react/button";
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";

Button.setPropsDefaults({
  status: "primary",
  variant: "tonal",
  size: "lg",
});

ThemeProvider.setPropsDefaults({
  tag: "section",
});
```

实例上显式传入的 Props 优先级始终高于全局默认值。调用 `setPropsDefaults` 不会追溯重绘已挂载实例；对象与函数工厂默认值（如 `ThemeProvider` 的 `styleVars: () => ({ ... })`）会按实例生成独立副本，不会跨实例共享引用。

## 全局交互与层级配置（`Context` / `useUIContext`）

从 `@maple-design/ui-react` 或 `@maple-design/ui-react/context` 导入 `Context` 单例与 `useUIContext` Hook：

```tsx
import { Context, useUIContext } from "@maple-design/ui-react/context";

// 调整后续新打开浮层的起始 z-index（默认 2000）
Context.zIndex = 2400;

// 全局关闭或开启触控水波纹反馈（默认 true）
Context.enableRipple = false;

export function RuntimeStatus() {
  const { zIndex, enableRipple } = useUIContext();
  return (
    <p>
      当前起始层级：{zIndex} · 波纹状态：{enableRipple ? "开启" : "关闭"}
    </p>
  );
}
```

### 配置项与运行时边界

| 字段 | 类型 | 默认值 | 行为说明 |
| --- | --- | --- | --- |
| `Context.zIndex` | `number` | `2000` | 控制后续新打开弹层（`Popup`、`Dialog`、`Popover` 等）分配的起始层级，不追溯修改已打开的浮层 |
| `Context.enableRipple` | `boolean` | `true` | 设为 `false` 时抑制新建水波纹动画，不影响按钮点击或单元格交互事件 |

`Context` 是基于外部订阅存储（`useSyncExternalStore`）实现的模块级单例：

- **SSR 与水合安全**：服务端快照固定使用初始层级 `2000`，客户端挂载后才按当前 `Context.zIndex` 递增分配，确保首屏 HTML 与水合无层级不一致警告。
- **不要用于请求级隔离**：同一 Node 进程内的多个 SSR 请求共享模块单例，请勿在服务端请求处理函数中直接修改 `Context`。测试环境下层级不自动递增，以便快照断言保持稳定。
