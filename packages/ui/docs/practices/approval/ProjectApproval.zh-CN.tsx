import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface ApprovalOrder {
  id: string;
  title: string;
  applicant: string;
  detail: string;
  status: "待审批" | "已通过" | "已驳回";
  step: number;
  comment: string;
}

const initialOrders: ApprovalOrder[] = [
  {
    id: "APR-301",
    title: "华东超充站高峰服务费调整",
    applicant: "陈琳 · 场站运营组",
    detail: "0.45 → 0.38 元/kWh",
    status: "待审批",
    step: 2,
    comment: "",
  },
  {
    id: "APR-302",
    title: "嘉定仓液冷枪线应急申领",
    applicant: "吴甲明 · 现场排障组",
    detail: "申领 4 套液冷终端组件",
    status: "待审批",
    step: 2,
    comment: "",
  },
  {
    id: "APR-300",
    title: "OCC 看板只读权限申请",
    applicant: "孟帅 · 平台架构组",
    detail: "角色 occ:viewer",
    status: "已通过",
    step: 3,
    comment: "同意授权",
  },
];

export default function ProjectApproval() {
  const [tab, setTab] = useState("pending");
  const [popupOpen, setPopupOpen] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [remark, setRemark] = useState("");
  const [orders, setOrders] = useState(initialOrders);

  const current = orders.find((o) => o.id === currentId) ?? null;

  const visibleOrders = useMemo(
    () => orders.filter((o) => (tab === "pending" ? o.status === "待审批" : o.status !== "待审批")),
    [orders, tab],
  );

  function openDetail(item: ApprovalOrder) {
    setCurrentId(item.id);
    setRemark("");
    setPopupOpen(true);
  }

  function decide(pass: boolean) {
    if (!current) return;
    if (!pass && !remark.trim()) {
      Message.warning("驳回时请填写修改意见");
      return;
    }
    const nextStatus = pass ? "已通过" : "已驳回";
    const nextComment = remark.trim() || "同意执行";
    setOrders((prev) =>
      prev.map((o) =>
        o.id === current.id
          ? {
              ...o,
              status: nextStatus,
              step: pass ? 3 : 2,
              comment: nextComment,
            }
          : o,
      ),
    );
    setPopupOpen(false);
    Message.success(`${current.id} ${nextStatus}`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="移动流程审批中心" showBack={false}>
          碎片化快速核对变更摘要、查看纵向审批链路并签署意见
        </MpPageHeader>
      </MpCard>

      <MpTabs value={tab} tabListAriaLabel="审批状态" hideContent onValueChange={(val) => setTab(String(val))}>
        <MpTabPane name="pending" title="待我审批" />
        <MpTabPane name="done" title="我已处理" />
      </MpTabs>

      {visibleOrders.length === 0 ? (
        <MpEmpty description="暂无待审批单据" />
      ) : (
        <MpSpace direction="column" block size="sm">
          {visibleOrders.map((item) => (
            <MpCard
              key={item.id}
              title={item.title}
              subtitle={`${item.applicant} · ${item.detail}`}
              titleAction={
                <MpTag
                  color={item.status === "已通过" ? "green" : item.status === "已驳回" ? "red" : "brand"}
                  size="sm"
                >
                  {item.status}
                </MpTag>
              }
              footer={
                <MpButton
                  size="sm"
                  status={item.status === "待审批" ? "primary" : "default"}
                  variant={item.status === "待审批" ? "default" : "outline"}
                  block
                  onClick={() => openDetail(item)}
                >
                  {item.status === "待审批" ? "去审批" : "查看详情"}
                </MpButton>
              }
            />
          ))}
        </MpSpace>
      )}

      <MpPopup open={popupOpen} placement="bottom" onOpenChange={setPopupOpen}>
        {current && (
          <MpCard
            title={current.title}
            footer={
              current.status === "待审批" ? (
                <MpSpace direction="column" block size="xs">
                  <MpButton status="primary" variant="default" block onClick={() => decide(true)}>
                    审批通过
                  </MpButton>
                  <MpButton status="danger" variant="outline" block onClick={() => decide(false)}>
                    驳回修改
                  </MpButton>
                </MpSpace>
              ) : (
                <MpButton variant="outline" block onClick={() => setPopupOpen(false)}>
                  关闭
                </MpButton>
              )
            }
          >
            <MpSpace direction="column" block size="sm">
              <MpSteps
                orientation="vertical"
                modelValue={current.step}
                status={
                  current.status === "已通过" ? "finish" : current.status === "已驳回" ? "error" : "process"
                }
              >
                <MpStep description="申请人已提交变更明细">发起审批申请</MpStep>
                <MpStep description="部门主管核对影响范围与权限">主管复核审批</MpStep>
                <MpStep description="系统自动下发配置并归档">策略归档生效</MpStep>
              </MpSteps>
              <MpCell title="单据编号" border>{current.id}</MpCell>
              <MpCell title="申请人" border>{current.applicant}</MpCell>
              <MpCell title="变更摘要" border>{current.detail}</MpCell>
              {current.comment && <MpCell title="签署意见">{current.comment}</MpCell>}
              {current.status === "待审批" && (
                <MpTextarea
                  aria-label="审批意见"
                  value={remark}
                  placeholder="填写审批意见（驳回必填）"
                  onValueChange={(val) => setRemark(val ?? "")}
                />
              )}
            </MpSpace>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
