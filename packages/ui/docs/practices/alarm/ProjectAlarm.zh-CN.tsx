import { useMemo, useState } from "react";
import { Message, type UploadFileItem } from "@maple-design/ui-react";

interface AlarmTicket {
  id: string;
  level: "P0" | "P1";
  title: string;
  status: "待接单" | "处理中" | "已恢复";
  owner: string;
  logs: string[];
}

const engineers = [
  { label: "孟帅", value: "孟帅" },
  { label: "吴甲明", value: "吴甲明" },
  { label: "陈琳", value: "陈琳" },
];

const initialTickets: AlarmTicket[] = [
  {
    id: "ALM-901",
    level: "P0",
    title: "虹桥站 2 号枪线过温 (92°C)",
    status: "待接单",
    owner: "待认领",
    logs: ["14:32 网关触发 P0 过温保护告警"],
  },
  {
    id: "ALM-902",
    level: "P1",
    title: "苏州工业园站 BMS 通讯断连",
    status: "处理中",
    owner: "吴甲明",
    logs: ["14:15 吴甲明 已接单赶往现场", "14:10 心跳连续超时"],
  },
];

export default function ProjectAlarm() {
  const [tab, setTab] = useState("all");
  const [popupOpen, setPopupOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [assignee, setAssignee] = useState("吴甲明");
  const [note, setNote] = useState("");
  const [photos, setPhotos] = useState<UploadFileItem[]>([
    { uid: "p-1", name: "terminal-check.jpg", status: "success", percent: 100 },
  ]);
  const [tickets, setTickets] = useState(initialTickets);

  const active = tickets.find((t) => t.id === activeId) ?? null;

  const list = useMemo(
    () =>
      tickets.filter(
        (t) => tab === "all" || (tab === "done" ? t.status === "已恢复" : t.status !== "已恢复"),
      ),
    [tickets, tab],
  );

  function acceptTicket(id: string) {
    setTickets((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "处理中",
              owner: "我（当前值班）",
              logs: ["刚刚 移动端左滑快捷接单", ...item.logs],
            }
          : item,
      ),
    );
    Message.success(`已接单 ${id}`);
  }

  function openHandle(item: AlarmTicket) {
    setActiveId(item.id);
    setAssignee(item.owner === "待认领" ? "吴甲明" : item.owner);
    setNote("");
    setPopupOpen(true);
  }

  function transferTicket() {
    if (!active) return;
    setTickets((prev) =>
      prev.map((item) =>
        item.id === active.id
          ? {
              ...item,
              owner: assignee,
              status: "处理中",
              logs: [`刚刚 转派工单至 ${assignee}`, ...item.logs],
            }
          : item,
      ),
    );
    Message.info(`已转派给 ${assignee}`);
  }

  function closeTicket() {
    if (!active) return;
    const summary = note.trim() || "冷却泵排气恢复正常";
    setTickets((prev) =>
      prev.map((item) =>
        item.id === active.id
          ? {
              ...item,
              status: "已恢复",
              logs: [`刚刚 现场拍照回传并关单：${summary}`, ...item.logs],
            }
          : item,
      ),
    );
    setPopupOpen(false);
    Message.success("工单已闭环");
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpNoticeBar status="danger" text="P0 紧急告警：虹桥站 2 号枪线过温，请左滑卡片立即接单处置。" />

      <MpTabs value={tab} tabListAriaLabel="工单状态" hideContent onValueChange={(val) => setTab(String(val))}>
        <MpTabPane name="all" title="全部工单" />
        <MpTabPane name="open" title="待办处理" />
        <MpTabPane name="done" title="已恢复" />
      </MpTabs>

      <MpSpace direction="column" block size="sm">
        {list.map((item) => (
          <MpSwipeCell
            key={item.id}
            name={item.id}
            right={
              item.status === "待接单" ? (
                <MpButton
                  status="primary"
                  variant="default"
                  style={{ height: "100%", borderRadius: 0 }}
                  onClick={() => acceptTicket(item.id)}
                >
                  接单
                </MpButton>
              ) : undefined
            }
          >
            <MpCard
              title={item.title}
              subtitle={`${item.id} · 责任人：${item.owner}`}
              titleAction={
                <MpTag
                  color={item.status === "已恢复" ? "green" : item.level === "P0" ? "red" : "orange"}
                  size="sm"
                >
                  {item.level} · {item.status}
                </MpTag>
              }
              footer={
                <MpButton
                  size="sm"
                  status="primary"
                  variant={item.status === "已恢复" ? "outline" : "default"}
                  block
                  onClick={() => openHandle(item)}
                >
                  {item.status === "已恢复" ? "查看排障轨迹" : "现场上报 / 转派"}
                </MpButton>
              }
            />
          </MpSwipeCell>
        ))}
      </MpSpace>

      <MpPopup open={popupOpen} placement="bottom" onOpenChange={setPopupOpen}>
        {active && (
          <MpCard
            title={`现场处置 · ${active.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                {active.status !== "已恢复" && (
                  <MpButton status="primary" variant="default" block onClick={closeTicket}>
                    确认恢复关单
                  </MpButton>
                )}
                <MpButton variant="outline" block onClick={() => setPopupOpen(false)}>
                  关闭
                </MpButton>
              </MpSpace>
            }
          >
            <MpSpace direction="column" block size="sm">
              {active.status !== "已恢复" && (
                <MpForm layout="horizontal" labelColFlex="4.8rem" itemDivider>
                  <MpFormItem label="协同转派">
                    <MpSpace align="center" block>
                      <MpPeopleSelect
                        aria-label="协同转派"
                        value={assignee}
                        options={engineers}
                        onValueChange={(val) => setAssignee(String(val ?? "吴甲明"))}
                      />
                      <MpButton size="xs" variant="outline" onClick={transferTicket}>
                        转派
                      </MpButton>
                    </MpSpace>
                  </MpFormItem>
                  <MpFormItem label="现场照片">
                    <MpUpload
                      aria-label="现场照片"
                      value={photos}
                      maxFiles={3}
                      autoUpload={false}
                      onChange={(files) => setPhotos(files ?? [])}
                    />
                  </MpFormItem>
                  <MpFormItem label="排障说明">
                    <MpTextarea
                      aria-label="排障说明"
                      value={note}
                      variant="standard"
                      placeholder="输入现场处置措施"
                      onValueChange={(val) => setNote(val ?? "")}
                    />
                  </MpFormItem>
                </MpForm>
              )}

              <MpSection title="流转记录">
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
