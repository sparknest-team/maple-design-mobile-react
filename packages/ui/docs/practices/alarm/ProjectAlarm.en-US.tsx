import { useMemo, useState } from "react";
import { Message, type UploadFileItem } from "@maple-design/ui-react";

interface AlarmTicket {
  id: string;
  level: "P0" | "P1";
  title: string;
  status: "Open" | "Assigned" | "Resolved";
  owner: string;
  logs: string[];
}

const engineers = [
  { label: "Liam", value: "Liam" },
  { label: "Noah", value: "Noah" },
  { label: "Emma", value: "Emma" },
];

const initialTickets: AlarmTicket[] = [
  {
    id: "ALM-901",
    level: "P0",
    title: "Hongqiao Hub #2 Cable Overheat",
    status: "Open",
    owner: "Unassigned",
    logs: ["14:32 Thermal protection triggered (92C)"],
  },
  {
    id: "ALM-902",
    level: "P1",
    title: "Suzhou Hub BMS Heartbeat Lost",
    status: "Assigned",
    owner: "Noah",
    logs: ["14:15 Noah accepted ticket on mobile"],
  },
];

export default function ProjectAlarm() {
  const [tab, setTab] = useState("all");
  const [popupOpen, setPopupOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [assignee, setAssignee] = useState("Noah");
  const [note, setNote] = useState("");
  const [photos, setPhotos] = useState<UploadFileItem[]>([
    { uid: "p-1", name: "coolant-check.jpg", status: "success", percent: 100 },
  ]);
  const [tickets, setTickets] = useState(initialTickets);

  const active = tickets.find((t) => t.id === activeId) ?? null;

  const list = useMemo(
    () =>
      tickets.filter(
        (t) => tab === "all" || (tab === "done" ? t.status === "Resolved" : t.status !== "Resolved"),
      ),
    [tickets, tab],
  );

  function acceptTicket(id: string) {
    setTickets((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Assigned",
              owner: "Liam (On duty)",
              logs: ["Just now Accepted via mobile swipe", ...item.logs],
            }
          : item,
      ),
    );
    Message.success(`Accepted ${id}`);
  }

  function openHandle(item: AlarmTicket) {
    setActiveId(item.id);
    setAssignee(item.owner === "Unassigned" ? "Noah" : item.owner);
    setNote("");
    setPopupOpen(true);
  }

  function reassign() {
    if (!active) return;
    setTickets((prev) =>
      prev.map((item) =>
        item.id === active.id
          ? {
              ...item,
              owner: assignee,
              status: "Assigned",
              logs: [`Just now Reassigned to ${assignee}`, ...item.logs],
            }
          : item,
      ),
    );
    Message.info(`Reassigned to ${assignee}`);
  }

  function resolveTicket() {
    if (!active) return;
    const summary = note.trim() || "Pump bled and verified";
    setTickets((prev) =>
      prev.map((item) =>
        item.id === active.id
          ? {
              ...item,
              status: "Resolved",
              logs: [`Just now Closed with photo: ${summary}`, ...item.logs],
            }
          : item,
      ),
    );
    setPopupOpen(false);
    Message.success("Ticket closed");
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpNoticeBar status="danger" text="P0 Critical: Hongqiao #2 cable overheat. Swipe left to accept." />

      <MpTabs value={tab} tabListAriaLabel="Ticket status" hideContent onValueChange={(val) => setTab(String(val))}>
        <MpTabPane name="all" title="All" />
        <MpTabPane name="open" title="Active" />
        <MpTabPane name="done" title="Resolved" />
      </MpTabs>

      <MpSpace direction="column" block size="sm">
        {list.map((item) => (
          <MpSwipeCell
            key={item.id}
            name={item.id}
            right={
              item.status === "Open" ? (
                <MpButton
                  status="primary"
                  variant="default"
                  style={{ height: "100%", borderRadius: 0 }}
                  onClick={() => acceptTicket(item.id)}
                >
                  Accept
                </MpButton>
              ) : undefined
            }
          >
            <MpCard
              title={item.title}
              subtitle={`${item.id} · Owner: ${item.owner}`}
              titleAction={
                <MpTag
                  color={item.status === "Resolved" ? "green" : item.level === "P0" ? "red" : "orange"}
                  size="sm"
                >
                  {item.level} · {item.status}
                </MpTag>
              }
              footer={
                <MpButton
                  size="sm"
                  status="primary"
                  variant={item.status === "Resolved" ? "outline" : "default"}
                  block
                  onClick={() => openHandle(item)}
                >
                  {item.status === "Resolved" ? "View Timeline" : "Report Fix / Reassign"}
                </MpButton>
              }
            />
          </MpSwipeCell>
        ))}
      </MpSpace>

      <MpPopup open={popupOpen} placement="bottom" onOpenChange={setPopupOpen}>
        {active && (
          <MpCard
            title={`Field Action · ${active.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                {active.status !== "Resolved" && (
                  <MpButton status="primary" variant="default" block onClick={resolveTicket}>
                    Resolve Ticket
                  </MpButton>
                )}
                <MpButton variant="outline" block onClick={() => setPopupOpen(false)}>
                  Close
                </MpButton>
              </MpSpace>
            }
          >
            <MpSpace direction="column" block size="sm">
              {active.status !== "Resolved" && (
                <MpForm layout="vertical">
                  <MpFormItem label="Reassign">
                    <MpSpace align="center" block>
                      <MpPeopleSelect
                        aria-label="Reassign"
                        value={assignee}
                        options={engineers}
                        onValueChange={(val) => setAssignee(String(val ?? "Noah"))}
                      />
                      <MpButton size="sm" variant="outline" onClick={reassign}>
                        Assign
                      </MpButton>
                    </MpSpace>
                  </MpFormItem>
                  <MpFormItem label="Field Photo">
                    <MpUpload
                      aria-label="Field Photo"
                      value={photos}
                      maxFiles={3}
                      autoUpload={false}
                      onChange={(files) => setPhotos(files ?? [])}
                    />
                  </MpFormItem>
                  <MpFormItem label="Resolution Note">
                    <MpTextarea
                      aria-label="Resolution Note"
                      value={note}
                      placeholder="Describe fix"
                      onValueChange={(val) => setNote(val ?? "")}
                    />
                  </MpFormItem>
                </MpForm>
              )}

              <MpSection title="Timeline">
                <MpTimeline>
                  {active.logs.map((log, i) => (
                    <MpTimelineItem key={i}>{log}</MpTimelineItem>
                  ))}
                </MpTimeline>
              </MpSection>
            </MpSpace>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
