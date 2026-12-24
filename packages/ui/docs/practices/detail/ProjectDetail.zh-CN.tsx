import { useState } from "react";
import { Message } from "@maple-design/ui-react";

interface CheckItem {
  id: string;
  label: string;
  done: boolean;
}

const initialChecks: CheckItem[] = [
  { id: "c1", label: "BMS 电池管理系统通讯报文自检正常", done: true },
  { id: "c2", label: "高压防震箱体锁扣与运输铅封完好无损", done: true },
  { id: "c3", label: "随车调拨交接单与实物件数核对一致", done: false },
];

const initialLogs = [
  { time: "14:20", text: "吴甲明 完成上海嘉定中心仓出库绝缘复检" },
  { time: "11:05", text: "孟帅 创建电池跨仓调拨流转单 BAT-2026-0892" },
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
      setLogs((prev) => [{ time: "刚刚", text: `${val ? "完成核验" : "撤回核验"}：${target.label}` }, ...prev]);
    }
  }

  function advance() {
    if (!allDone) {
      Message.warning("请先勾选完成全部现场安全核验项");
      return;
    }
    if (step < 3) {
      setStep(3);
      setLogs((prev) => [{ time: "刚刚", text: "现场确认签收完毕，电池包已入站上架" }, ...prev]);
      Message.success("已完成入站签收");
    }
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="电池跨仓调拨流转单详情"
          showBack={false}
          extra={
            <MpTag color={step === 3 ? "green" : "brand"} size="sm">
              {step === 3 ? "已入站签收" : "待现场核验"}
            </MpTag>
          }
          footer={
            listHref ? (
              <MpLink data-docs-link href={listHref} status="primary" size="sm">
                返回查询列表页
              </MpLink>
            ) : undefined
          }
        >
          单据编号 BAT-2026-0892 · 100kWh 长续航电池资产调拨
        </MpPageHeader>
      </MpCard>

      <MpSection title="流转阶段进度">
        <MpCard>
          <MpSteps orientation="vertical" modelValue={step} status={step === 3 ? "finish" : "process"}>
            <MpStep description="上海嘉定中心仓已完成出库扫码与装车">调拨单立项与出库复检</MpStep>
            <MpStep description="接收站工程师核对 BMS 状态、铅封与随车单据">到达场站现场安全核验</MpStep>
            <MpStep description="确认签收并同步更新换电站可用电池台账">场站入库签收与上架</MpStep>
          </MpSteps>
        </MpCard>
      </MpSection>

      <MpSection title="资产基础档案">
        <MpCard>
          <MpCell title="电池包规格" border>100kWh 长续航动力电池包</MpCell>
          <MpCell title="调出仓库" border>上海嘉定中心备件仓</MpCell>
          <MpCell title="接收场站" border>苏州工业园综合换电站</MpCell>
          <MpCell title="现场交接负责人">孟帅（华东运维组）</MpCell>
        </MpCard>
      </MpSection>

      <MpCard>
        <MpTabs defaultValue="checks" tabListAriaLabel="详情记录">
          <MpTabPane name="checks" title="现场安全核验清单">
            {checks.map((item) => (
              <MpCell key={item.id} border>
                <MpCheckbox checked={item.done} onValueChange={(v) => toggleItem(item.id, Boolean(v))}>
                  {item.label}
                </MpCheckbox>
              </MpCell>
            ))}
          </MpTabPane>
          <MpTabPane name="logs" title="审计与流转轨迹">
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
          {step >= 3 ? "已完成场站入库签收" : "确认核验通过并入站签收"}
        </MpButton>
      </MpSafeArea>
    </MpSpace>
  );
}
