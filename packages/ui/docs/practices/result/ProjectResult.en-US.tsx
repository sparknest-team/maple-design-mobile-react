import { useState } from "react";
import { Message, type ResultStatus } from "@maple-design/ui-react";

type Mode = "success" | "warning" | "403" | "500";

const configs: Record<Mode, { status: ResultStatus; title: string; subtitle: string; code: string; cta: string }> = {
  success: {
    status: "success",
    title: "Field Inspection Archived",
    subtitle: "All 12 electrical checks and thermal measurements for Hongqiao Hub are synced.",
    code: "RECEIPT-2026-8841",
    cta: "Verify Cloud Receipt",
  },
  warning: {
    status: "warning",
    title: "Cached Offline for Weak-Network Sync",
    subtitle: "3 nameplate photos are encrypted locally in underground parking and queued for auto-upload.",
    code: "OFFLINE-CACHE-03",
    cta: "Retry Upload Queue",
  },
  "403": {
    status: "403",
    title: "High-Voltage Breaker Role Required",
    subtitle: "Your Field Inspector role cannot trip HV breakers remotely. Request Shift Lead elevation.",
    code: "AUTH-HV-LOCK",
    cta: "Request Temporary Elevation",
  },
  "500": {
    status: "500",
    title: "Edge Gateway Handshake Timeout",
    subtitle: "Station controller is restarting its telemetry daemon. Retry shortly or report trace ID.",
    code: "TRACE-9920-503",
    cta: "Reconnect Gateway",
  },
};

export default function ProjectResult({
  listHref,
}: {
  detailHref?: (id: string) => string;
  listHref?: string;
  formHref?: string;
  dashboardHref?: string;
} = {}) {
  const [mode, setMode] = useState<Mode>("success");
  const current = configs[mode];

  function handlePrimary() {
    if (mode === "500" || mode === "warning") {
      setMode("success");
      Message.success("Retry succeeded — all cached records synced");
    } else {
      Message.success(`Executed: ${current.cta}`);
    }
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="Mobile Results & Recovery">
          Receipts, offline queue warnings, 403 elevation requests, and 500 reconnects
        </MpPageHeader>
      </MpCard>

      <MpTabs
        variant="capsule"
        value={mode}
        hideContent
        onValueChange={(val) => setMode(val as Mode)}
      >
        <MpTabs.TabPane name="success" title="Success" />
        <MpTabs.TabPane name="warning" title="Offline Queue" />
        <MpTabs.TabPane name="403" title="403 Access" />
        <MpTabs.TabPane name="500" title="500 Timeout" />
      </MpTabs>

      <MpCard>
        <MpResult
          status={current.status}
          title={current.title}
          subtitle={current.subtitle}
          extra={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={handlePrimary}>
                {current.cta}
              </MpButton>
              {listHref && (
                <a className="ds-md-link" data-docs-link href={listHref} style={{ textAlign: "center", paddingTop: 4 }}>
                  Back to Station List
                </a>
              )}
            </MpSpace>
          }
        >
          <MpCell title="Reference / Trace ID" border>{current.code}</MpCell>
          <MpCell title="Timestamp" border>2026-12-21 17:45</MpCell>
          <MpCell title="Response Team">East Grid Mobile Response Unit</MpCell>
        </MpResult>
      </MpCard>
    </MpSpace>
  );
}
