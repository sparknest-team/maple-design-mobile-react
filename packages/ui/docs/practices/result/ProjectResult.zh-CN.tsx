import { useState } from "react";
import { Message, type ResultStatus } from "@maple-design/ui-react";

type Mode = "success" | "warning" | "403" | "500";

const configs: Record<Mode, { status: ResultStatus; title: string; subtitle: string; code: string; cta: string }> = {
  success: {
    status: "success",
    title: "现场巡检工单已归档",
    subtitle: "虹桥换电站 12 项电气安全指标与红外测温记录已同步至云端台账。",
    code: "RECEIPT-2026-8841",
    cta: "核对云端归档回执",
  },
  warning: {
    status: "warning",
    title: "离线暂存待弱网补传",
    subtitle: "地下车库信号较弱，3 张现场铭牌照片已加密暂存本地，恢复联网后自动续传。",
    code: "OFFLINE-CACHE-03",
    cta: "立即重试上传队列",
  },
  "403": {
    status: "403",
    title: "暂无高压配电柜远程分闸权限",
    subtitle: "当前账号为「驻站巡检员」，执行高压远程分合闸需申请「区域值班长」临时授权。",
    code: "AUTH-HV-LOCK",
    cta: "一键发起临时授权",
  },
  "500": {
    status: "500",
    title: "边缘网关遥测握手超时",
    subtitle: "场站本地网关正在重启主控进程，请稍后重试连接或上报诊断编号。",
    code: "TRACE-9920-503",
    cta: "重新连接场站网关",
  },
};

export default function ProjectResult({
  listHref,
}: {
  detailHref?: (id: string) => string;
  listHref?: string;
  formHref?: string;
  dashboardHref?: string;
} = {}) {
  const [mode, setMode] = useState<Mode>("success");
  const current = configs[mode];

  function handlePrimary() {
    if (mode === "500" || mode === "warning") {
      setMode("success");
      Message.success("重试成功，数据已完整同步至云端");
    } else {
      Message.success(`已执行：${current.cta}`);
    }
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="移动结果与异常恢复">
          覆盖提交回执、弱网离线暂存、403 临时授权与 500 故障重连
        </MpPageHeader>
      </MpCard>

      <MpTabs
        variant="capsule"
        value={mode}
        hideContent
        onValueChange={(val) => setMode(val as Mode)}
      >
        <MpTabs.TabPane name="success" title="提交成功" />
        <MpTabs.TabPane name="warning" title="弱网暂存" />
        <MpTabs.TabPane name="403" title="403 无权限" />
        <MpTabs.TabPane name="500" title="500 故障" />
      </MpTabs>

      <MpCard>
        <MpResult
          status={current.status}
          title={current.title}
          subtitle={current.subtitle}
          extra={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={handlePrimary}>
                {current.cta}
              </MpButton>
              {listHref && (
                <a className="ds-md-link" data-docs-link href={listHref} style={{ textAlign: "center", paddingTop: 4 }}>
                  返回场站列表
                </a>
              )}
            </MpSpace>
          }
        >
          <MpCell title="回执/追踪单号" border>{current.code}</MpCell>
          <MpCell title="触发时间" border>2026-12-21 17:45</MpCell>
          <MpCell title="值班响应组">华东现场机动排障组</MpCell>
        </MpResult>
      </MpCard>
    </MpSpace>
  );
}
