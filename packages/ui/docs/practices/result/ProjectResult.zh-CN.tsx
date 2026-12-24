import { useState } from "react";
import { Message, type ResultStatus } from "@maple-design/ui-react";

type Mode = "success" | "offline" | "forbidden" | "empty";

const configs: Record<
  Exclude<Mode, "empty">,
  { status: ResultStatus; title: string; subtitle: string; primary: string; secondary: string }
> = {
  success: {
    status: "success",
    title: "现场抢修工单已办结",
    subtitle: "单号 WO-2026-8812 · 排障照片与恢复报文已同步至调度中心",
    primary: "返回移动工单列表",
    secondary: "查看办结电子回执",
  },
  offline: {
    status: "danger",
    title: "地下场站网络连接异常",
    subtitle: "当前移动网络信号较弱，核验数据暂未上传成功，请移动至信号良好区域重试。",
    primary: "立即重试上传",
    secondary: "暂存为本地离线草稿",
  },
  forbidden: {
    status: "warning",
    title: "403 暂无远程控制权限",
    subtitle: "当前账号仅具巡检只读权限，需申请「现场运维工程师」角色授权后方可下发指令。",
    primary: "一键发起权限申请",
    secondary: "联系当班值班长",
  },
};

export default function ProjectResult({
  detailHref,
  listHref,
}: {
  detailHref?: (id: string) => string;
  listHref?: string;
  formHref?: string;
  dashboardHref?: string;
} = {}) {
  const [mode, setMode] = useState<Mode>("success");

  function act(label: string) {
    Message.info(`执行操作：${label}`);
  }

  const current = mode === "empty" ? null : configs[mode];

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="移动结果与异常恢复反馈" showBack={false}>
          覆盖办结回执、户外弱网重试、403 权限申请与搜索空状态
        </MpPageHeader>
      </MpCard>

      <MpTabs
        value={mode}
        variant="capsule"
        tabListAriaLabel="结果状态场景"
        hideContent
        onValueChange={(val) => setMode(val as Mode)}
      >
        <MpTabPane name="success" title="办结成功回执" />
        <MpTabPane name="offline" title="弱网连接异常" />
        <MpTabPane name="forbidden" title="403 权限拦截" />
        <MpTabPane name="empty" title="搜索结果为空" />
      </MpTabs>

      {mode === "empty" || !current ? (
        <MpCard>
          <MpEmpty description="当前筛选条件下未找到匹配的附近场站">
            <MpButton status="primary" variant="default" size="sm" onClick={() => act("清空全部筛选条件")}>
              清空全部筛选条件
            </MpButton>
          </MpEmpty>
        </MpCard>
      ) : (
        <MpCard>
          <MpResult
            status={current.status}
            title={current.title}
            subtitle={current.subtitle}
            extra={
              <MpSpace direction="column" block size="xs">
                <MpButton status="primary" variant="default" block onClick={() => act(current.primary)}>
                  {current.primary}
                </MpButton>
                <MpButton variant="outline" block onClick={() => act(current.secondary)}>
                  {current.secondary}
                </MpButton>
                {mode === "success" && detailHref && (
                  <MpLink data-docs-link href={detailHref("WO-2026-8812")} status="primary">
                    打开工单详情页
                  </MpLink>
                )}
                {listHref && (
                  <MpLink data-docs-link href={listHref} status="primary">
                    前往查询列表页
                  </MpLink>
                )}
              </MpSpace>
            }
          />
        </MpCard>
      )}
    </MpSpace>
  );
}
