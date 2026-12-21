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
    title: "液冷超充 02 号枪头温度越限急停",
    station: "上海虹桥超充站",
    metric: "枪温 86.4°C (阈值 80°C)",
    resolved: false,
    logs: ["17:12 边缘网关触发硬件温控急停锁止", "17:13 推送至驻站工程师掌上终端"],
  },
  {
    id: "ALM-904",
    level: "P1",
    title: "储能逆变器 PCS-B 通信丢包率偏高",
    station: "杭州滨江储能站",
    metric: "丢包率 4.8% (持续 5min)",
    resolved: false,
    logs: ["16:50 RS485 总线检测到间歇性重传"],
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
    const summary = note.trim() || "现场清理液冷散热滤网并完成满载温升复测，恢复并网";
    setAlarms((prev) =>
      prev.map((a) =>
        a.id === closingTarget.id
          ? { ...a, resolved: true, logs: [`刚刚 现场结单：${summary}`, ...a.logs] }
          : a,
      ),
    );
    Message.success(`工单 ${closingTarget.id} 已恢复结单`);
    setClosingTarget(null);
    setNote("");
  }

  return (
    <MpSpace direction="column" block size="md">
      {p0Count > 0 && (
        <MpNoticeBar
          status="danger"
          text={`当前有 ${p0Count} 条 P0 停机阻断告警待现场响应，请优先核查`}
        />
      )}

      <MpCard>
        <MpPageHeader
          title="移动告警与现场排障"
          footer={
            <MpRadioGroup
              aria-label="告警等级筛选"
              editMode="direct"
              variant="enclosed"
              size="sm"
              value={filter}
              options={[
                { label: "全部", value: "all" },
                { label: "P0 阻断", value: "P0" },
                { label: "待恢复", value: "active" },
              ]}
              onValueChange={(val) => setFilter(val as typeof filter)}
            />
          }
        >
          一线工程师一键接单、远程复位预检与现场排障回执录入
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
                {item.resolved ? "已恢复" : item.level}
              </MpTag>
            }
            footer={
              <MpSpace align="center">
                <MpButton size="sm" variant="outline" onClick={() => setSheetTarget(item)}>
                  快捷响应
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
                  {item.resolved ? "查看记录" : "排障结单"}
                </MpButton>
              </MpSpace>
            }
          />
        ))}
      </MpSpace>

      <MpActionSheet
        open={!!sheetTarget}
        title={sheetTarget ? `快速处置 · ${sheetTarget.id}` : "快速处置"}
        actions={[
          { name: "确认到站接单（同步状态至调度台）" },
          { name: "下发边缘网关自检复位指令" },
          { name: "呼叫二线电气专家远程会诊" },
        ]}
        onOpenChange={(open) => !open && setSheetTarget(null)}
        onSelect={(action) => {
          if (sheetTarget) {
            setAlarms((prev) =>
              prev.map((a) =>
                a.id === sheetTarget.id ? { ...a, logs: [`刚刚 执行动作：${action.name}`, ...a.logs] } : a,
              ),
            );
            Message.info(`已执行：${action.name}`);
          }
          setSheetTarget(null);
        }}
      />

      <MpPopup open={!!closingTarget} placement="bottom" onOpenChange={(open) => !open && setClosingTarget(null)}>
        {closingTarget && (
          <MpCard
            title={`排障记录 · ${closingTarget.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                {!closingTarget.resolved && (
                  <MpButton status="primary" variant="default" block onClick={closeTicket}>
                    确认恢复并结单
                  </MpButton>
                )}
                <MpButton variant="outline" block onClick={() => setClosingTarget(null)}>
                  关闭
                </MpButton>
              </MpSpace>
            }
          >
            <MpSpace direction="column" block size="sm">
              <MpCell title="告警场站" border>{closingTarget.station}</MpCell>
              <MpCell title="实时遥测" border>{closingTarget.metric}</MpCell>
              {!closingTarget.resolved && (
                <MpTextarea
                  aria-label="现场排障结论"
                  value={note}
                  placeholder="填写现场排障措施与复测数值"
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
