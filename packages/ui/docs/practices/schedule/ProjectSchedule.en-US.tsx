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
    station: "Hongqiao Swap Station",
    type: "Electrical Safety Inspection",
    done: false,
    checks: [
      { label: "Switchgear thermal rise and grounding resistance normal", checked: true },
      { label: "Aerosol fire-suppression gauge in green zone", checked: false },
    ],
  },
  {
    id: "INS-02",
    day: "today",
    slot: "14:00 - 16:00",
    station: "Jiading Central Supercharge Hub",
    type: "Liquid-Cooled Cable Audit",
    done: true,
    checks: [{ label: "Coolant reservoir level and circulation pump leak-free", checked: true }],
  },
  {
    id: "INS-03",
    day: "tomorrow",
    slot: "10:00 - 12:00",
    station: "Suzhou Industrial Swap Depot",
    type: "Quarterly Fire Interlock Drill",
    done: false,
    checks: [{ label: "Smoke detector relay trigger verified", checked: false }],
  },
];

export default function ProjectSchedule() {
  const [shifts, setShifts] = useState(initialShifts);
  const [dayTab, setDayTab] = useState<"today" | "tomorrow">("today");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [signed, setSigned] = useState(false);

  const visible = useMemo(() => shifts.filter((s) => s.day === dayTab), [shifts, dayTab]);
  const activeShift = shifts.find((s) => s.id === activeId) ?? null;

  function toggleCheck(idx: number, checked: boolean) {
    if (!activeShift) return;
    setShifts((prev) =>
      prev.map((s) =>
        s.id === activeShift.id
          ? {
              ...s,
              checks: s.checks.map((c, i) => (i === idx ? { ...c, checked } : c)),
            }
          : s,
      ),
    );
  }

  function finishInspect() {
    if (!activeShift) return;
    if (!activeShift.checks.every((c) => c.checked)) {
      Message.warning("Please complete all on-site safety checks first");
      return;
    }
    if (!signed) {
      Message.warning("Please sign in the signature pad before archiving");
      return;
    }
    setShifts((prev) => prev.map((s) => (s.id === activeShift.id ? { ...s, done: true } : s)));
    setActiveId(null);
    Message.success(`${activeShift.station} inspection signed and archived`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="Field Shift Execution Sheet">
          Complete sequential station safety checks on site and sign off electronically
        </MpPageHeader>
      </MpCard>

      <MpRadioGroup
        aria-label="Shift day selector"
        editMode="direct"
        variant="enclosed"
        size="sm"
        value={dayTab}
        options={[
          { label: "Today (12-21)", value: "today" },
          { label: "Tomorrow (12-22)", value: "tomorrow" },
        ]}
        onValueChange={(val) => setDayTab(val as typeof dayTab)}
      />

      <MpSpace direction="column" block size="sm">
        {visible.map((item) => (
          <MpCard
            key={item.id}
            title={item.station}
            subtitle={`${item.slot} · ${item.type}`}
            titleAction={
              <MpTag size="sm" color={item.done ? "green" : "brand"}>
                {item.done ? "Signed Off" : "Pending"}
              </MpTag>
            }
            footer={
              <MpButton
                size="sm"
                status={item.done ? "default" : "primary"}
                variant={item.done ? "outline" : "default"}
                block
                onClick={() => {
                  setActiveId(item.id);
                  setSigned(item.done);
                }}
              >
                {item.done ? "View Signed Record" : "Start Check-In & Sign"}
              </MpButton>
            }
          />
        ))}
      </MpSpace>

      <MpPopup open={!!activeShift} placement="bottom" onOpenChange={(open) => !open && setActiveId(null)}>
        {activeShift && (
          <MpCard
            title={`On-Site Verification · ${activeShift.station}`}
            footer={
              <MpSpace direction="column" block size="xs">
                {!activeShift.done && (
                  <MpButton status="primary" variant="default" block onClick={finishInspect}>
                    Confirm Signature & Archive
                  </MpButton>
                )}
                <MpButton variant="outline" block onClick={() => setActiveId(null)}>
                  Close
                </MpButton>
              </MpSpace>
            }
          >
            <MpSpace direction="column" block size="sm">
              {activeShift.checks.map((chk, idx) => (
                <MpCheckbox
                  key={idx}
                  checked={chk.checked}
                  disabled={activeShift.done}
                  onValueChange={(val) => toggleCheck(idx, Boolean(val))}
                >
                  {chk.label}
                </MpCheckbox>
              ))}

              {!activeShift.done && (
                <MpSection title="Inspector Electronic Signature">
                  <MpPaper>
                    <MpSignature status="primary" onEnd={() => setSigned(true)} />
                  </MpPaper>
                  <MpButton size="sm" variant="text" onClick={() => setSigned(true)}>
                    Apply Quick Test Signature
                  </MpButton>
                </MpSection>
              )}
            </MpSpace>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
