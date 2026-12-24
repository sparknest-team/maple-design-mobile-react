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
    station: "上海虹桥枢纽换电站",
    type: "电气安全例检",
    done: false,
    checks: [
      { label: "配电柜温升与接地电阻正常", checked: true },
      { label: "消防气溶胶装置压力在绿区", checked: false },
    ],
  },
  {
    id: "INS-02",
    day: "today",
    slot: "14:00 - 16:00",
    station: "嘉定中心超充站",
    type: "液冷枪线专项核验",
    done: true,
    checks: [{ label: "冷却液液位与循环泵无渗漏", checked: true }],
  },
  {
    id: "INS-03",
    day: "tomorrow",
    slot: "10:00 - 12:00",
    station: "苏州工业园换电站",
    type: "消防联动季检",
    done: false,
    checks: [{ label: "烟感报警器联动测试通过", checked: false }],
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
      Message.warning("请先勾选完成所有现场检查项");
      return;
    }
    if (!signed) {
      Message.warning("请在签名区手写签名确认");
      return;
    }
    setShifts((prev) => prev.map((s) => (s.id === activeShift.id ? { ...s, done: true } : s)));
    setPopupOpen(false);
    Message.success(`${activeShift.station} 巡检已签字归档`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="我的现场巡检排班执行单" showBack={false}>
          按班次查看今日巡检场站，到站逐项核验并手写电子签名归档
        </MpPageHeader>
      </MpCard>

      <MpRadioGroup
        aria-label="排班日期切换"
        value={dayTab}
        variant="enclosed"
        size="sm"
        options={[
          { label: "今日班次 (12-21)", value: "today" },
          { label: "明日预告 (12-22)", value: "tomorrow" },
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
                {item.done ? "已签字交接" : "待巡检"}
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
                {item.done ? "查看巡检记录" : "开始打卡与签字"}
              </MpButton>
            }
          />
        ))}
      </MpSpace>

      <MpPopup open={popupOpen} placement="bottom" onOpenChange={setPopupOpen}>
        {activeShift && (
          <MpCard
            title={`现场核验 · ${activeShift.station}`}
            footer={
              <MpSpace direction="column" block size="xs">
                {!activeShift.done && (
                  <MpButton status="primary" variant="default" block onClick={finishInspect}>
                    确认签字提交
                  </MpButton>
                )}
                <MpButton variant="outline" block onClick={() => setPopupOpen(false)}>
                  关闭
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
                <MpSection title="巡检人手写电子签名">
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
