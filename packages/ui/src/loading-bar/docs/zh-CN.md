# 加载进度

```tsx
import { useState } from "react";
import { Button as MpButton } from "@maple-design/ui-react/button";
import { Space as MpSpace } from "@maple-design/ui-react/space";
import { LoadingBar } from "@maple-design/ui-react/loading-bar";
import "@maple-design/ui-react/button/style";
import "@maple-design/ui-react/space/style";
import "@maple-design/ui-react/loading-bar/style";

export default function LoadingBarDemo() {
  const [style, setStyle] = useState<"initial" | "custom" | "default">("initial");

  function configure(next: typeof style) {
    if (next === "default") {
      LoadingBar.resetDefaultOptions();
    } else if (next === "custom") {
      LoadingBar.setDefaultOptions({ top: "54px", height: "5px", color: "#10afef", errorColor: "#ff8800" });
    } else {
      LoadingBar.setDefaultOptions({ top: "54px" });
    }
  }

  function changeStyle() {
    const next = style === "custom" ? "default" : "custom";
    configure(next);
    setStyle(next);
  }

  return (
    <>
      <h3 style={{ fontSize: "1.35rem", fontWeight: 600, lineHeight: 1.25, marginBlock: "1em" }}>基本使用</h3>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="primary" block onClick={() => { configure(style); LoadingBar.start(); }}>开始</MpButton>
        <MpButton status="primary" block onClick={() => LoadingBar.finish()}>结束</MpButton>
        <MpButton status="primary" block onClick={() => { configure(style); LoadingBar.error(); }}>错误</MpButton>
        <MpButton status="primary" block onClick={changeStyle}>{style === "custom" ? "清除样式" : "设置样式"}</MpButton>
      </MpSpace>
    </>
  );
}
```
