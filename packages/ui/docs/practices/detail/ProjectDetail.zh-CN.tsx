import { useState } from "react";
import { Message } from "@maple-design/ui-react";

const stageTitles = ["单据创建", "出库核验", "在途运输", "场站签收"];

export default function ProjectDetail() {
  const [stage, setStage] = useState(2);
  const [activeTab, setActiveTab] = useState<string | number>("checks");
  const [checks, setChecks] = useState([
    { id: "c1", label: "BMS 电芯压差小于 15mV 且绝缘检测合格", done: true },
    { id: "c2", label: "防震锁扣与温控冷板盲插接口封签完好", done: false },
  ]);
  const [logs, setLogs] = useState([
    { time: "10:30", text: "仓储专员 完成电池包 BMS 静态健康度复检" },
    { time: "09:15", text: "孟帅 创建 100kWh 电池资产跨仓调拨单 BAT-2026-0892" },
  ]);

  const finished = stage >= stageTitles.length;

  function advanceStage() {
    if (finished) return;
    const next = stage + 1;
    setStage(next);
    setLogs((prev) => [{ time: "刚刚", text: `流转节点推进至「${stageTitles[next - 1]}」` }, ...prev]);
    Message.success(`已推进至：${stageTitles[next - 1]}`);
  }

  function toggleCheck(id: string, checked: boolean) {
    setChecks((prev) => prev.map((item) => (item.id === id ? { ...item, done: checked } : item)));
    const target = checks.find((item) => item.id === id);
    if (target) {
      setLogs((prev) => [
        { time: "刚刚", text: `${checked ? "完成核验" : "撤回核验"}：${target.label}` },
        ...prev,
      ]);
    }
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="电池流转单详情"
          extra={<MpTag size="sm" color={finished ? "green" : "brand"}>{finished ? "已签收" : stageTitles[stage - 1]}</MpTag>}
          footer={
            <MpButton
              status="primary"
              variant="default"
              block
              disabled={finished}
              onClick={advanceStage}
            >
              {finished ? "流转已签收归档" : "推进下一流转阶段"}
            </MpButton>
          }
        >
          BAT-2026-0892 · 100kWh 液冷动力电池包跨仓调拨
        </MpPageHeader>
      </MpCard>

      <MpCard title="生命周期流转进度">
        <MpSteps
          orientation="vertical"
          modelValue={stage}
          status={finished ? "finish" : "process"}
        >
          <MpSteps.Step title="单据创建" description="09:15 · 孟帅 发起跨仓调拨立项单" />
          <MpSteps.Step title="出库核验" description="昆山区域中心仓完成 BMS 与气密性检测" />
          <MpSteps.Step title="在途运输" description="干线冷链专车 GPS 温控遥测回传中" />
          <MpSteps.Step title="场站签收" description="上海虹桥枢纽换电站扫码入仓上架" />
        </MpSteps>
      </MpCard>

      <MpCard title="基础档案">
        <MpCell title="调拨单号" border>BAT-2026-0892</MpCell>
        <MpCell title="资产规格" border>100kWh 长续航液冷电池包</MpCell>
        <MpCell title="调出仓库" border>昆山区域中心仓 (A-04)</MpCell>
        <MpCell title="目标场站" border>上海虹桥枢纽换电站</MpCell>
        <MpCell title="押运负责人" border>孟帅</MpCell>
        <MpCell title="电池健康度">98.6% SOH</MpCell>
      </MpCard>

      <MpCard>
        <MpTabs value={activeTab} onValueChange={setActiveTab}>
          <MpTabs.TabPane name="checks" title={`安全核验 (${checks.filter((c) => c.done).length}/${checks.length})`}>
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
          <MpTabs.TabPane name="timeline" title={`审计流水 (${logs.length})`}>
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
