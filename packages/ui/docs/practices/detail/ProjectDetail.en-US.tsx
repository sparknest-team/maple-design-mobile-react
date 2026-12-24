import { useState } from "react";
import { Message } from "@maple-design/ui-react";

interface CheckItem {
  id: string;
  label: string;
  done: boolean;
}

const initialChecks: CheckItem[] = [
  { id: "c1", label: "BMS telemetry self-test normal", done: true },
  { id: "c2", label: "High-voltage shockproof latches and transit seal intact", done: true },
  { id: "c3", label: "Transit manifest matches physical pack count", done: false },
];

const initialLogs = [
  { time: "14:20", text: "Noah completed outbound insulation recheck at Shanghai Jiading Depot" },
  { time: "11:05", text: "Liam created cross-depot battery transfer order BAT-2026-0892" },
];

export default function ProjectDetail({ listHref }: { listHref?: string } = {}) {
  const [step, setStep] = useState(2);
  const [checks, setChecks] = useState(initialChecks);
  const [logs, setLogs] = useState(initialLogs);

  const allDone = checks.every((c) => c.done);

  function toggleItem(id: string, val: boolean) {
    const target = checks.find((c) => c.id === id);
    setChecks((prev) => prev.map((c) => (c.id === id ? { ...c, done: val } : c)));
    if (target) {
      setLogs((prev) => [{ time: "Just now", text: `${val ? "Verified" : "Reopened"}: ${target.label}` }, ...prev]);
    }
  }

  function advance() {
    if (!allDone) {
      Message.warning("Complete all on-site safety checklist items first");
      return;
    }
    if (step < 3) {
      setStep(3);
      setLogs((prev) => [{ time: "Just now", text: "On-site sign-off confirmed; battery pack shelved" }, ...prev]);
      Message.success("Inbound sign-off completed");
    }
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="Cross-Depot Battery Transfer Detail"
          showBack={false}
          extra={
            <MpTag color={step === 3 ? "green" : "brand"} size="sm">
              {step === 3 ? "Signed & Shelved" : "Pending Check"}
            </MpTag>
          }
          footer={
            listHref ? (
              <MpLink data-docs-link href={listHref} status="primary" size="sm">
                Back to Query List
              </MpLink>
            ) : undefined
          }
        >
          Order BAT-2026-0892 · 100kWh Long-Range Battery Asset Transfer
        </MpPageHeader>
      </MpCard>

      <MpSection title="Transfer Lifecycle Stages">
        <MpCard>
          <MpSteps orientation="vertical" modelValue={step} status={step === 3 ? "finish" : "process"}>
            <MpStep description="Shanghai Jiading Depot completed outbound scan and loading">
              Order Created & Outbound Recheck
            </MpStep>
            <MpStep description="Receiving engineer verifies BMS telemetry, seal, and manifest">
              On-Site Safety Verification
            </MpStep>
            <MpStep description="Confirm receipt and update swap hub available inventory">
              Station Sign-off & Shelving
            </MpStep>
          </MpSteps>
        </MpCard>
      </MpSection>

      <MpSection title="Asset Profile">
        <MpCard>
          <MpCell title="Pack Specification" border>100kWh Long-Range Traction Pack</MpCell>
          <MpCell title="Source Depot" border>Shanghai Jiading Central Depot</MpCell>
          <MpCell title="Receiving Station" border>Suzhou Industrial Park Swap Hub</MpCell>
          <MpCell title="On-Site Handover Lead">Liam (East Field Ops)</MpCell>
        </MpCard>
      </MpSection>

      <MpCard>
        <MpTabs defaultValue="checks" tabListAriaLabel="Detail records">
          <MpTabPane name="checks" title="On-Site Safety Checklist">
            {checks.map((item) => (
              <MpCell key={item.id} border>
                <MpCheckbox checked={item.done} onValueChange={(v) => toggleItem(item.id, Boolean(v))}>
                  {item.label}
                </MpCheckbox>
              </MpCell>
            ))}
          </MpTabPane>
          <MpTabPane name="logs" title="Audit & Transfer Trail">
            <MpTimeline>
              {logs.map((log, idx) => (
                <MpTimelineItem key={idx} label={log.time}>
                  {log.text}
                </MpTimelineItem>
              ))}
            </MpTimeline>
          </MpTabPane>
        </MpTabs>
      </MpCard>

      <MpSafeArea edges={["bottom"]}>
        <MpButton status="primary" variant="default" block disabled={step >= 3} onClick={advance}>
          {step >= 3 ? "Station Inbound Sign-off Completed" : "Confirm Checks & Sign Off Inbound"}
        </MpButton>
      </MpSafeArea>
    </MpSpace>
  );
}
