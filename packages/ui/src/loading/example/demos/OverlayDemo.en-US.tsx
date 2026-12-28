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
        <h4 style={{ margin: "12px 0 4px", fontSize: 14 }}>Basic usage</h4>
        <MpSwitch
          aria-label="Basic usage"
          editMode="direct"
          value={basic}
          onValueChange={(value) => setBasic(value === true)}
        />
        <MpCard
          ref={setBasicHost}
          title="Introduction"
          description="LoadingOverlay shows a loading mask inside the current container and preserves the content structure."
        />
        <h4 style={{ margin: "12px 0 4px", fontSize: 14 }}>Advanced configuration</h4>
        <MpSwitch
          aria-label="Advanced configuration"
          editMode="direct"
          value={configured}
          onValueChange={(value) => setConfigured(value === true)}
        />
        <MpCard
          ref={setConfiguredHost}
          title="Introduction"
          description="LoadingOverlay shows a loading mask inside the current container and preserves the content structure."
        />
      </MpSpace>
      <LoadingOverlay host={basicHost} loading={basic} />
      <LoadingOverlay
        host={configuredHost}
        loading={configured}
        tip="Loading..."
        color="var(--mp-sys-color-action-primary)"
        background="color-mix(in srgb, var(--mp-sys-color-surface-default) 72%, transparent)"
      />
    </>
  );
}
