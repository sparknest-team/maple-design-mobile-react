import { useState } from "react";
import { Message } from "@maple-design/ui-react";

const stageTitles = ["Order Created", "Outbound Check", "In Transit", "Depot Signed"];

export default function ProjectDetail() {
  const [stage, setStage] = useState(2);
  const [activeTab, setActiveTab] = useState<string | number>("checks");
  const [checks, setChecks] = useState([
    { id: "c1", label: "BMS cell voltage delta under 15mV and insulation verified", done: true },
    { id: "c2", label: "Shockproof latches and quick-disconnect coolant seals intact", done: false },
  ]);
  const [logs, setLogs] = useState([
    { time: "10:30", text: "Warehouse inspector completed BMS static SOH check" },
    { time: "09:15", text: "Liam created 100kWh battery transfer order BAT-2026-0892" },
  ]);

  const finished = stage >= stageTitles.length;

  function advanceStage() {
    if (finished) return;
    const next = stage + 1;
    setStage(next);
    setLogs((prev) => [{ time: "Just now", text: `Workflow advanced to "${stageTitles[next - 1]}"` }, ...prev]);
    Message.success(`Advanced to: ${stageTitles[next - 1]}`);
  }

  function toggleCheck(id: string, checked: boolean) {
    setChecks((prev) => prev.map((item) => (item.id === id ? { ...item, done: checked } : item)));
    const target = checks.find((item) => item.id === id);
    if (target) {
      setLogs((prev) => [
        { time: "Just now", text: `${checked ? "Verified" : "Reopened"}: ${target.label}` },
        ...prev,
      ]);
    }
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="Battery Transfer Detail"
          extra={<MpTag size="sm" color={finished ? "green" : "brand"}>{finished ? "Signed Off" : stageTitles[stage - 1]}</MpTag>}
          footer={
            <MpButton
              status="primary"
              variant="default"
              block
              disabled={finished}
              onClick={advanceStage}
            >
              {finished ? "Transfer Completed" : "Advance Stage"}
            </MpButton>
          }
        >
          BAT-2026-0892 · 100kWh Liquid-Cooled Pack Cross-Depot Transfer
        </MpPageHeader>
      </MpCard>

      <MpCard title="Lifecycle Progress">
        <MpSteps
          orientation="vertical"
          modelValue={stage}
          status={finished ? "finish" : "process"}
        >
          <MpSteps.Step title="Order Created" description="09:15 · Liam initiated cross-depot transfer order" />
          <MpSteps.Step title="Outbound Check" description="Kunshan hub verified BMS balance and coolant seal" />
          <MpSteps.Step title="In Transit" description="Linehaul carrier streaming GPS and thermal telemetry" />
          <MpSteps.Step title="Depot Signed" description="Hongqiao swap station scanned pack into active bay" />
        </MpSteps>
      </MpCard>

      <MpCard title="Core Archive">
        <MpCell title="Order ID" border>BAT-2026-0892</MpCell>
        <MpCell title="Asset Spec" border>100kWh Liquid-Cooled Pack</MpCell>
        <MpCell title="Source Depot" border>Kunshan Regional Hub (A-04)</MpCell>
        <MpCell title="Target Station" border>Hongqiao Swap Station</MpCell>
        <MpCell title="Custodian" border>Liam</MpCell>
        <MpCell title="State of Health">98.6% SOH</MpCell>
      </MpCard>

      <MpCard>
        <MpTabs value={activeTab} onValueChange={setActiveTab}>
          <MpTabs.TabPane name="checks" title={`Safety Checks (${checks.filter((c) => c.done).length}/${checks.length})`}>
            <MpSpace direction="column" block size="sm" style={{ paddingTop: 12 }}>
              {checks.map((item) => (
                <MpCheckbox
                  key={item.id}
                  checked={item.done}
                  onValueChange={(val) => toggleCheck(item.id, Boolean(val))}
                >
                  {item.label}
                </MpCheckbox>
              ))}
            </MpSpace>
          </MpTabs.TabPane>
          <MpTabs.TabPane name="timeline" title={`Audit Log (${logs.length})`}>
            <div style={{ paddingTop: 12 }}>
              <MpTimeline>
                {logs.map((log, idx) => (
                  <MpTimelineItem key={idx} label={log.time}>
                    {log.text}
                  </MpTimelineItem>
                ))}
              </MpTimeline>
            </div>
          </MpTabs.TabPane>
        </MpTabs>
      </MpCard>
    </MpSpace>
  );
}
