import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface FieldAlarm {
  id: string;
  level: "P0" | "P1";
  title: string;
  station: string;
  metric: string;
  resolved: boolean;
  logs: string[];
}

const initialAlarms: FieldAlarm[] = [
  {
    id: "ALM-901",
    level: "P0",
    title: "Liquid-cooled Connector #2 thermal cutoff",
    station: "Hongqiao Supercharge Hub",
    metric: "86.4°C (Limit 80°C)",
    resolved: false,
    logs: ["17:12 Edge gateway engaged thermal emergency lockout", "17:13 Pushed to on-site engineer mobile app"],
  },
  {
    id: "ALM-904",
    level: "P1",
    title: "Inverter PCS-B RS485 packet loss elevated",
    station: "Binjiang Storage Park",
    metric: "Loss 4.8% (5m window)",
    resolved: false,
    logs: ["16:50 Intermittent bus B retries detected"],
  },
];

export default function ProjectAlarm() {
  const [alarms, setAlarms] = useState(initialAlarms);
  const [filter, setFilter] = useState<"all" | "P0" | "active">("all");
  const [sheetTarget, setSheetTarget] = useState<FieldAlarm | null>(null);
  const [closingTarget, setClosingTarget] = useState<FieldAlarm | null>(null);
  const [note, setNote] = useState("");

  const p0Count = alarms.filter((a) => a.level === "P0" && !a.resolved).length;
  const visible = useMemo(
    () =>
      alarms.filter((a) => {
        if (filter === "P0") return a.level === "P0";
        if (filter === "active") return !a.resolved;
        return true;
      }),
    [alarms, filter],
  );

  function closeTicket() {
    if (!closingTarget) return;
    const summary = note.trim() || "Cleaned coolant intake filter, verified full-load thermal curve, and restored bay";
    setAlarms((prev) =>
      prev.map((a) =>
        a.id === closingTarget.id
          ? { ...a, resolved: true, logs: [`Just now Resolved on site: ${summary}`, ...a.logs] }
          : a,
      ),
    );
    Message.success(`Incident ${closingTarget.id} resolved`);
    setClosingTarget(null);
    setNote("");
  }

  return (
    <MpSpace direction="column" block size="md">
      {p0Count > 0 && (
        <MpNoticeBar
          status="danger"
          text={`${p0Count} unresolved P0 critical incident requires immediate on-site check`}
        />
      )}

      <MpCard>
        <MpPageHeader
          title="Field Incident Dispatch"
          footer={
            <MpRadioGroup
              aria-label="Alarm filter"
              editMode="direct"
              variant="enclosed"
              size="sm"
              value={filter}
              options={[
                { label: "All", value: "all" },
                { label: "P0 Critical", value: "P0" },
                { label: "Open", value: "active" },
              ]}
              onValueChange={(val) => setFilter(val as typeof filter)}
            />
          }
        >
          One-tap acknowledgment, remote self-test commands, and field repair closure
        </MpPageHeader>
      </MpCard>

      <MpSpace direction="column" block size="sm">
        {visible.map((item) => (
          <MpCard
            key={item.id}
            title={item.title}
            subtitle={`${item.id} · ${item.station} · ${item.metric}`}
            titleAction={
              <MpTag size="sm" color={item.resolved ? "green" : item.level === "P0" ? "red" : "orange"}>
                {item.resolved ? "Resolved" : item.level}
              </MpTag>
            }
            footer={
              <MpSpace align="center">
                <MpButton size="sm" variant="outline" onClick={() => setSheetTarget(item)}>
                  Quick Action
                </MpButton>
                <MpButton
                  size="sm"
                  status={item.resolved ? "default" : "primary"}
                  variant={item.resolved ? "outline" : "default"}
                  onClick={() => {
                    setClosingTarget(item);
                    setNote("");
                  }}
                >
                  {item.resolved ? "View Log" : "Resolve"}
                </MpButton>
              </MpSpace>
            }
          />
        ))}
      </MpSpace>

      <MpActionSheet
        open={!!sheetTarget}
        title={sheetTarget ? `Quick Triage · ${sheetTarget.id}` : "Quick Triage"}
        actions={[
          { name: "Acknowledge arrival on site" },
          { name: "Trigger edge controller self-test" },
          { name: "Escalate to Tier-2 electrical specialist" },
        ]}
        onOpenChange={(open) => !open && setSheetTarget(null)}
        onSelect={(action) => {
          if (sheetTarget) {
            setAlarms((prev) =>
              prev.map((a) =>
                a.id === sheetTarget.id ? { ...a, logs: [`Just now Action: ${action.name}`, ...a.logs] } : a,
              ),
            );
            Message.info(`Executed: ${action.name}`);
          }
          setSheetTarget(null);
        }}
      />

      <MpPopup open={!!closingTarget} placement="bottom" onOpenChange={(open) => !open && setClosingTarget(null)}>
        {closingTarget && (
          <MpCard
            title={`Repair Closure · ${closingTarget.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                {!closingTarget.resolved && (
                  <MpButton status="primary" variant="default" block onClick={closeTicket}>
                    Confirm Recovery & Close
                  </MpButton>
                )}
                <MpButton variant="outline" block onClick={() => setClosingTarget(null)}>
                  Close
                </MpButton>
              </MpSpace>
            }
          >
            <MpSpace direction="column" block size="sm">
              <MpCell title="Station" border>{closingTarget.station}</MpCell>
              <MpCell title="Telemetry" border>{closingTarget.metric}</MpCell>
              {!closingTarget.resolved && (
                <MpTextarea
                  aria-label="Field Resolution Note"
                  value={note}
                  placeholder="Record field repair steps and verification reading"
                  onValueChange={(val) => setNote(val ?? "")}
                />
              )}
              <MpTimeline>
                {closingTarget.logs.map((entry, idx) => (
                  <MpTimelineItem key={idx}>{entry}</MpTimelineItem>
                ))}
              </MpTimeline>
            </MpSpace>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
