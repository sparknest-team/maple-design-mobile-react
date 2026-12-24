import { useState } from "react";
import type { TabsVariant } from "@maple-design/ui-react/tabs";

const variants: TabsVariant[] = ["line", "card", "outline", "plain", "capsule", "enclosed"];
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function Variants() {
  const [variant, setVariant] = useState<TabsVariant>("line");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");

  return (
    <>
      <div style={{ display: "grid", gap: 16, marginBottom: 16 }}>
        <div style={{ display: "grid", gap: 8 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>样式变体</span>
          <MpRadioGroup
            aria-label="样式变体"
            value={variant}
            options={variants}
            onValueChange={next => setVariant(next as TabsVariant)}
          />
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>尺寸</span>
          <MpRadioGroup
            aria-label="尺寸"
            value={size}
            options={[...sizes]}
            onValueChange={next => setSize(next as (typeof sizes)[number])}
          />
        </div>
      </div>
      <MpTabs variant={variant} size={size} defaultValue="news">
        <MpTabsNavs aria-label="内容分类">
          <MpTabNav name="news" title="资讯" />
          <MpTabNav name="favorites" title="收藏" />
          <MpTabNav name="history" title="历史" />
        </MpTabsNavs>
        <MpTabsItems>
          <MpTabItem name="news">最新资讯</MpTabItem>
          <MpTabItem name="favorites">我的收藏</MpTabItem>
          <MpTabItem name="history">浏览历史</MpTabItem>
        </MpTabsItems>
      </MpTabs>
    </>
  );
}
