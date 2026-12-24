在图片可见时进行加载。

## 基础示例

### 基本使用

<demo src="../example/demos/LazyDemo.zh-CN.tsx"></demo>

## 内容与展示

### 背景图懒加载

<demo src="../example/demos/LazyBackground.zh-CN.tsx"></demo>

### 内联属性

可以通过内联属性修改 `loading`、`error` 图片和总尝试次数（包含首次请求）。

```tsx
export default function InlineLazyAttributes() {
  return (
    <MpLazy src="https://maple.show/vue/cat.jpg" target="background-image">
      {(ref) => (
        <div
          ref={(el) => {
            if (el) {
              el.setAttribute("lazy-loading", "https://xxx.cn/loading.png");
              el.setAttribute("lazy-error", "https://xxx.cn/error.png");
              el.setAttribute("lazy-attempt", "3");
            }
            ref(el);
          }}
          role="img"
          aria-label="猫"
          style={{
            width: "100%",
            height: 200,
            backgroundSize: "cover",
            backgroundPosition: "center",
            pointerEvents: "none",
          }}
        />
      )}
    </MpLazy>
  );
}
```

### 插件

`Lazy.configure` 提供了全局配置入口，可以设置默认的懒加载选项。

```ts
import { Lazy } from "@maple-design/ui-react";

Lazy.configure({
  loading: "https://xxx.cn/loading.png",
  error: "https://xxx.cn/error.png",
  attempt: 3,
  throttleWait: 300,
  events: [
    "scroll",
    "wheel",
    "mousewheel",
    "resize",
    "animationend",
    "transitionend",
    "touchmove",
  ],
  filter(lazy) {
    // 可以访问 lazy 上下文的所有属性，执行属性拦截，例如将图片地址 http -> https
    lazy.src = lazy.src.replace("http://", "https://");
  },
});
```
