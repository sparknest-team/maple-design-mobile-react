# LocaleProvider

局部词典按键回退到外层词典和全局语言包。词典中的语言标识取自注册键。

```tsx
import { useState } from "react";

export default function DeliverySettings() {
  const [alternate, setAlternate] = useState(false);
  return <section>
    <MpButton onClick={() => setAlternate(value => !value)}>切换提示文案</MpButton>
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": { "common.close": alternate ? "收起通知" : "关闭通知" } }}>
      <MpAlert closable>配送通知</MpAlert>
    </MpLocaleProvider>
  </section>;
}
```

包根入口及 `/locale-provider` 子路径均导出 `localeProviderProps`。
