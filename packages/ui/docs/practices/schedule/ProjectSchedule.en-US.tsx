import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface ShiftItem {
  id: string;
  day: "today" | "tomorrow";
  slot: string;
  station: string;
  type: string;
  done: boolean;
  checks: Array<{ label: string; checked: boolean }>;
}

const initialShifts: ShiftItem[] = [
  {
    id: "INS-01",
    day: "today",
    slot: "09:30 - 11:30",
    station: "Hongqiao Swap Hub",
    type: "Electrical Safety Check",
    done: false,
    checks: [
      { label: "Cabinet temperature and grounding verified", checked: true },
      { label: "Aerosol fire-suppression pressure in green zone", checked: false },
    ],
  },
  {
    id: "INS-02",
    day: "today",
    slot: "14:00 - 16:00",
    station: "Jiading Supercharger",
    type: "Coolant Loop Check",
    done: true,
    checks: [{ label: "Reservoir level and pump seal verified", checked: true }],
  },
  {
    id: "INS-03",
    day: "tomorrow",
    slot: "10:00 - 12:00",
    station: "Suzhou Park Hub",
    type: "Quarterly Fire Drill",
    done: false,
    checks: [{ label: "Smoke sensor relay test passed", checked: false }],
  },
];

export default function ProjectSchedule() {
  const [dayTab, setDayTab] = useState<"today" | "tomorrow">("today");
  const [popupOpen, setPopupOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [signed, setSigned] = useState(false);
  const [shifts, setShifts] = useState(initialShifts);

  const visibleShifts = useMemo(() => shifts.filter((s) => s.day === dayTab), [shifts, dayTab]);
  const activeShift = shifts.find((s) => s.id === activeId) ?? null;

  function openCheck(item: ShiftItem) {
    setActiveId(item.id);
    setSigned(item.done);
    setPopupOpen(true);
  }

  function toggleCheck(idx: number, checked: boolean) {
    if (!activeShift) return;
    setShifts((prev) =>
      prev.map((s) =>
        s.id === activeShift.id
          ? { ...s, checks: s.checks.map((c, i) => (i === idx ? { ...c, checked } : c)) }
          : s,
      ),
    );
  }

  function finishInspect() {
    if (!activeShift) return;
    if (!activeShift.checks.every((c) => c.checked)) {
      Message.warning("Complete all checklist items first");
      return;
    }
    if (!signed) {
      Message.warning("Sign inside the signature pad to confirm");
      return;
    }
    setShifts((prev) => prev.map((s) => (s.id === activeShift.id ? { ...s, done: true } : s)));
    setPopupOpen(false);
    Message.success(`${activeShift.station} signed and archived`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="My Field Inspection Shifts" showBack={false}>
          On-site safety checklist verification and handwritten signature handover
        </MpPageHeader>
      </MpCard>

      <MpRadioGroup
        aria-label="Shift day switcher"
        value={dayTab}
        variant="enclosed"
        size="sm"
        options={[
          { label: "Today (Dec 21)", value: "today" },
          { label: "Tomorrow (Dec 22)", value: "tomorrow" },
        ]}
        onValueChange={(val) => setDayTab(val as typeof dayTab)}
      />

      <MpSpace direction="column" block size="sm">
        {visibleShifts.map((item) => (
          <MpCard
            key={item.id}
            title={item.station}
            subtitle={`${item.slot} · ${item.type}`}
            titleAction={
              <MpTag color={item.done ? "green" : "brand"} size="sm">
                {item.done ? "Signed" : "Scheduled"}
              </MpTag>
            }
            footer={
              <MpButton
                size="sm"
                status={item.done ? "default" : "primary"}
                variant={item.done ? "outline" : "default"}
                block
                onClick={() => openCheck(item)}
              >
                {item.done ? "View Record" : "Start Checklist & Sign"}
              </MpButton>
            }
          />
        ))}
      </MpSpace>

      <MpPopup open={popupOpen} placement="bottom" onOpenChange={setPopupOpen}>
        {activeShift && (
          <MpCard
            title={`Inspect · ${activeShift.station}`}
            footer={
              <MpSpace direction="column" block size="xs">
                {!activeShift.done && (
                  <MpButton status="primary" variant="default" block onClick={finishInspect}>
                    Submit & Sign
                  </MpButton>
                )}
                <MpButton variant="outline" block onClick={() => setPopupOpen(false)}>
                  Close
                </MpButton>
              </MpSpace>
            }
          >
            <MpSpace direction="column" block size="sm">
              {activeShift.checks.map((chk, idx) => (
                <MpCell key={idx} border>
                  <MpCheckbox
                    checked={chk.checked}
                    disabled={activeShift.done}
                    onValueChange={(val) => toggleCheck(idx, Boolean(val))}
                  >
                    {chk.label}
                  </MpCheckbox>
                </MpCell>
              ))}

              {!activeShift.done && (
                <MpSection title="Inspector Signature">
                  <MpPaper>
                    <MpSignature status="primary" onEnd={() => setSigned(true)} />
                  </MpPaper>
                </MpSection>
              )}
            </MpSpace>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
