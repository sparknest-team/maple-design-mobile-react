Load when the image is visible.

## Basic examples

### Basic Usage

<demo src="../example/demos/LazyDemo.en-US.tsx"></demo>

## Content and presentation

### Background Image Lazy Load

<demo src="../example/demos/LazyBackground.en-US.tsx"></demo>

### Inline Attributes

You can modify the `loading`, `error` image, and `reload attempts` by using inline properties.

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
          aria-label="Cat"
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

### Plugin

Use `Lazy.configure` to set the default `Lazy` load options globally.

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
    // All properties of the context can be accessed and intercepted, e.g. http -> https
    lazy.src = lazy.src.replace("http://", "https://");
  },
});
```
