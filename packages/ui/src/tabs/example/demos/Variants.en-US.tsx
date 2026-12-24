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
          <span style={{ fontSize: 13, opacity: 0.7 }}>Variant</span>
          <MpRadioGroup
            aria-label="Variant"
            value={variant}
            options={variants}
            onValueChange={next => setVariant(next as TabsVariant)}
          />
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          <span style={{ fontSize: 13, opacity: 0.7 }}>Size</span>
          <MpRadioGroup
            aria-label="Size"
            value={size}
            options={[...sizes]}
            onValueChange={next => setSize(next as (typeof sizes)[number])}
          />
        </div>
      </div>
      <MpTabs variant={variant} size={size} defaultValue="news">
        <MpTabsNavs aria-label="Content category">
          <MpTabNav name="news" title="News" />
          <MpTabNav name="favorites" title="Favorite" />
          <MpTabNav name="history" title="History" />
        </MpTabsNavs>
        <MpTabsItems>
          <MpTabItem name="news">Latest news</MpTabItem>
          <MpTabItem name="favorites">My favorites</MpTabItem>
          <MpTabItem name="history">Browsing history</MpTabItem>
        </MpTabsItems>
      </MpTabs>
    </>
  );
}
