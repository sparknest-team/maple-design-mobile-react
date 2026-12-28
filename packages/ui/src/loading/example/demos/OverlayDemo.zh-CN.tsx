import { useState } from "react";
import { LoadingOverlay } from "@maple-design/ui-react/loading";
import "@maple-design/ui-react/loading/style";

export default function OverlayDemo() {
  const [basic, setBasic] = useState(false);
  const [basicHost, setBasicHost] = useState<HTMLDivElement | null>(null);
  const [configured, setConfigured] = useState(false);
  const [configuredHost, setConfiguredHost] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <MpSpace direction="column">
        <h4 style={{ margin: "12px 0 4px", fontSize: 14 }}>简单用法</h4>
        <MpSwitch
          aria-label="简单用法"
          editMode="direct"
          value={basic}
          onValueChange={(value) => setBasic(value === true)}
        />
        <MpCard
          ref={setBasicHost}
          title="介绍"
          description="LoadingOverlay 在当前容器内渲染加载遮罩，保留原有内容结构。"
        />
        <h4 style={{ margin: "12px 0 4px", fontSize: 14 }}>复杂配置</h4>
        <MpSwitch
          aria-label="复杂配置"
          editMode="direct"
          value={configured}
          onValueChange={(value) => setConfigured(value === true)}
        />
        <MpCard
          ref={setConfiguredHost}
          title="介绍"
          description="LoadingOverlay 在当前容器内渲染加载遮罩，保留原有内容结构。"
        />
      </MpSpace>
      <LoadingOverlay host={basicHost} loading={basic} />
      <LoadingOverlay
        host={configuredHost}
        loading={configured}
        tip="加载中..."
        color="var(--mp-sys-color-action-primary)"
        background="color-mix(in srgb, var(--mp-sys-color-surface-default) 72%, transparent)"
      />
    </>
  );
}
