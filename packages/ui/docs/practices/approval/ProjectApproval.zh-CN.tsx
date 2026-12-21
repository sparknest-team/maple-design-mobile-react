import { useState } from "react";
import { Message } from "@maple-design/ui-react";

interface MobileApproval {
  id: string;
  title: string;
  applicant: string;
  scope: string;
  step: number;
  status: "pending" | "approved" | "rejected";
  remark: string;
}

const initialOrders: MobileApproval[] = [
  {
    id: "APR-301",
    title: "华东大区晚高峰动态服务费上调方案",
    applicant: "孟帅",
    scope: "涉及 28 座超充站 · +0.15 元/kWh",
    step: 2,
    status: "pending",
    remark: "待华东区域运营主管签署复核意见",
  },
  {
    id: "APR-305",
    title: "深圳南山站增补 2 组 100kWh 备品电池包",
    applicant: "林悦",
    scope: "预算 ¥ 168,000 · 紧急备库",
    step: 2,
    status: "pending",
    remark: "仓储中心已核实当前可用备品低于安全线",
  },
];

export default function ProjectApproval() {
  const [orders, setOrders] = useState(initialOrders);
  const [activeId, setActiveId] = useState<string | number>("APR-301");
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reason, setReason] = useState("");

  const current = orders.find((o) => o.id === activeId) ?? orders[0];

  function approveCurrent() {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === current.id
          ? { ...o, step: 3, status: "approved", remark: "区域主管已移动端签批通过，自动下发生效" }
          : o,
      ),
    );
    Message.success(`单据 ${current.id} 已签批通过`);
  }

  function rejectCurrent() {
    if (!reason.trim()) {
      Message.warning("请填写驳回修改意见");
      return;
    }
    setOrders((prev) =>
      prev.map((o) =>
        o.id === current.id ? { ...o, status: "rejected", remark: `已驳回：${reason.trim()}` } : o,
      ),
    );
    setRejectOpen(false);
    setReason("");
    Message.info(`单据 ${current.id} 已退回修改`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="移动审批与流程签批">
          纵向节点完整呈现会签上下文，单手快速完成通过或退回留痕
        </MpPageHeader>
      </MpCard>

      <MpTabs variant="capsule" value={activeId} hideContent onValueChange={setActiveId}>
        {orders.map((item) => (
          <MpTabs.TabPane key={item.id} name={item.id} title={`${item.id} (${item.status === "pending" ? "待审" : item.status === "approved" ? "已过" : "驳回"})`} />
        ))}
      </MpTabs>

      <MpCard
        title={current.title}
        subtitle={current.id}
        titleAction={
          <MpTag
            size="sm"
            color={current.status === "approved" ? "green" : current.status === "rejected" ? "red" : "brand"}
          >
            {current.status === "approved" ? "已通过" : current.status === "rejected" ? "已驳回" : "待签批"}
          </MpTag>
        }
      >
        <MpCell title="申请人" border>{current.applicant}</MpCell>
        <MpCell title="影响范围" border>{current.scope}</MpCell>
        <MpCell title="风控预检">规则冲突与预算额度校验通过</MpCell>
      </MpCard>

      <MpCard title="审批流转进度">
        <MpSteps
          orientation="vertical"
          modelValue={current.step}
          status={current.status === "rejected" ? "error" : current.status === "approved" ? "finish" : "process"}
        >
          <MpSteps.Step title="提交变更申请" description={`09:40 · ${current.applicant} 发起审批单并锁定快照`} />
          <MpSteps.Step title="区域主管复核" description={current.remark} />
          <MpSteps.Step title="自动下发生效" description="归档审计流水并推送生效回执至企业微信" />
        </MpSteps>
      </MpCard>

      <MpSafeArea edges={["bottom"]}>
        <MpSpace block>
          <MpButton
            variant="outline"
            status="danger"
            block
            disabled={current.status !== "pending"}
            onClick={() => setRejectOpen(true)}
          >
            驳回修改
          </MpButton>
          <MpButton
            status="primary"
            variant="default"
            block
            disabled={current.status !== "pending"}
            onClick={approveCurrent}
          >
            审批通过
          </MpButton>
        </MpSpace>
      </MpSafeArea>

      <MpPopup open={rejectOpen} placement="bottom" onOpenChange={setRejectOpen}>
        <MpCard
          title={`驳回单据 · ${current.id}`}
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="danger" variant="default" block onClick={rejectCurrent}>
                确认退回修改
              </MpButton>
              <MpButton variant="outline" block onClick={() => setRejectOpen(false)}>
                取消
              </MpButton>
            </MpSpace>
          }
        >
          <MpTextarea
            aria-label="驳回修改意见"
            value={reason}
            placeholder="请输入需补充的测算依据或修改建议"
            onValueChange={(val) => setReason(val ?? "")}
          />
        </MpCard>
      </MpPopup>
    </MpSpace>
  );
}
