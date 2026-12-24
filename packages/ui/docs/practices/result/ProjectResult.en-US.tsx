import { useState } from "react";
import { Message, type ResultStatus } from "@maple-design/ui-react";

type Mode = "success" | "offline" | "forbidden" | "empty";

const configs: Record<
  Exclude<Mode, "empty">,
  { status: ResultStatus; title: string; subtitle: string; primary: string; secondary: string }
> = {
  success: {
    status: "success",
    title: "Field Repair Ticket Completed",
    subtitle: "Ticket WO-2026-8812 · Repair photos and recovery telemetry synced to dispatch center",
    primary: "Back to Mobile Ticket List",
    secondary: "View Completion Receipt",
  },
  offline: {
    status: "danger",
    title: "Underground Station Network Disconnected",
    subtitle: "Mobile signal is weak and verification data has not uploaded yet. Move to an area with coverage and retry.",
    primary: "Retry Upload Now",
    secondary: "Save as Offline Draft",
  },
  forbidden: {
    status: "warning",
    title: "403 Remote Control Permission Required",
    subtitle: "Your account has read-only inspection access. Request the Field Operations Engineer role to send commands.",
    primary: "Request Role Access",
    secondary: "Contact Shift Supervisor",
  },
};

export default function ProjectResult({
  detailHref,
  listHref,
}: {
  detailHref?: (id: string) => string;
  listHref?: string;
  formHref?: string;
  dashboardHref?: string;
} = {}) {
  const [mode, setMode] = useState<Mode>("success");

  function act(label: string) {
    Message.info(`Action executed: ${label}`);
  }

  const current = mode === "empty" ? null : configs[mode];

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="Mobile Results & Exception Recovery" showBack={false}>
          Covers completion receipts, weak-network retries, 403 access requests, and empty searches
        </MpPageHeader>
      </MpCard>

      <MpTabs
        value={mode}
        variant="capsule"
        tabListAriaLabel="Result state scenarios"
        hideContent
        onValueChange={(val) => setMode(val as Mode)}
      >
        <MpTabPane name="success" title="Completed Receipt" />
        <MpTabPane name="offline" title="Offline Error" />
        <MpTabPane name="forbidden" title="403 Access Blocked" />
        <MpTabPane name="empty" title="Empty Search" />
      </MpTabs>

      {mode === "empty" || !current ? (
        <MpCard>
          <MpEmpty description="No nearby stations match the active filters">
            <MpButton status="primary" variant="default" size="sm" onClick={() => act("Clear All Filters")}>
              Clear All Filters
            </MpButton>
          </MpEmpty>
        </MpCard>
      ) : (
        <MpCard>
          <MpResult
            status={current.status}
            title={current.title}
            subtitle={current.subtitle}
            extra={
              <MpSpace direction="column" block size="xs">
                <MpButton status="primary" variant="default" block onClick={() => act(current.primary)}>
                  {current.primary}
                </MpButton>
                <MpButton variant="outline" block onClick={() => act(current.secondary)}>
                  {current.secondary}
                </MpButton>
                {mode === "success" && detailHref && (
                  <MpLink data-docs-link href={detailHref("WO-2026-8812")} status="primary">
                    Open Ticket Detail
                  </MpLink>
                )}
                {listHref && (
                  <MpLink data-docs-link href={listHref} status="primary">
                    Go to Query List
                  </MpLink>
                )}
              </MpSpace>
            }
          />
        </MpCard>
      )}
    </MpSpace>
  );
}
