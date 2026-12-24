import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface ApprovalOrder {
  id: string;
  title: string;
  applicant: string;
  detail: string;
  status: "Pending" | "Approved" | "Rejected";
  step: number;
  comment: string;
}

const initialOrders: ApprovalOrder[] = [
  {
    id: "APR-301",
    title: "East Grid Peak Tariff Update",
    applicant: "Emma · Operations",
    detail: "0.45 -> 0.38 USD/kWh",
    status: "Pending",
    step: 2,
    comment: "",
  },
  {
    id: "APR-302",
    title: "Liquid-Cooled Cable Request",
    applicant: "Noah · Field Service",
    detail: "4 assemblies for Suzhou",
    status: "Pending",
    step: 2,
    comment: "",
  },
  {
    id: "APR-300",
    title: "OCC Viewer Role Grant",
    applicant: "Liam · Platform",
    detail: "Role occ:viewer",
    status: "Approved",
    step: 3,
    comment: "Approved",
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
    () => orders.filter((o) => (tab === "pending" ? o.status === "Pending" : o.status !== "Pending")),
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
      Message.warning("Enter a reason before rejecting");
      return;
    }
    const nextStatus = pass ? "Approved" : "Rejected";
    const nextComment = remark.trim() || "Approved";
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
        <MpPageHeader title="Mobile Approval Center" showBack={false}>
          Fast summary review, vertical workflow tracking and sign-off
        </MpPageHeader>
      </MpCard>

      <MpTabs value={tab} tabListAriaLabel="Approval queues" hideContent onValueChange={(val) => setTab(String(val))}>
        <MpTabPane name="pending" title="Pending" />
        <MpTabPane name="done" title="Processed" />
      </MpTabs>

      {visibleOrders.length === 0 ? (
        <MpEmpty description="No pending requests" />
      ) : (
        <MpSpace direction="column" block size="sm">
          {visibleOrders.map((item) => (
            <MpCard
              key={item.id}
              title={item.title}
              subtitle={`${item.applicant} · ${item.detail}`}
              titleAction={
                <MpTag
                  color={item.status === "Approved" ? "green" : item.status === "Rejected" ? "red" : "brand"}
                  size="sm"
                >
                  {item.status}
                </MpTag>
              }
              footer={
                <MpButton
                  size="sm"
                  status={item.status === "Pending" ? "primary" : "default"}
                  variant={item.status === "Pending" ? "default" : "outline"}
                  block
                  onClick={() => openDetail(item)}
                >
                  {item.status === "Pending" ? "Review Request" : "View Details"}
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
              current.status === "Pending" ? (
                <MpSpace direction="column" block size="xs">
                  <MpButton status="primary" variant="default" block onClick={() => decide(true)}>
                    Approve
                  </MpButton>
                  <MpButton status="danger" variant="outline" block onClick={() => decide(false)}>
                    Reject
                  </MpButton>
                </MpSpace>
              ) : (
                <MpButton variant="outline" block onClick={() => setPopupOpen(false)}>
                  Close
                </MpButton>
              )
            }
          >
            <MpSpace direction="column" block size="sm">
              <MpSteps
                orientation="vertical"
                modelValue={current.step}
                status={
                  current.status === "Approved" ? "finish" : current.status === "Rejected" ? "error" : "process"
                }
              >
                <MpStep description="Applicant submitted change details">Request Submitted</MpStep>
                <MpStep description="Manager verifying scope and policy">Manager Review</MpStep>
                <MpStep description="Configuration published automatically">Archived & Effective</MpStep>
              </MpSteps>
              <MpCell title="Request ID" border>{current.id}</MpCell>
              <MpCell title="Applicant" border>{current.applicant}</MpCell>
              <MpCell title="Change" border>{current.detail}</MpCell>
              {current.comment && <MpCell title="Comment">{current.comment}</MpCell>}
              {current.status === "Pending" && (
                <MpTextarea
                  aria-label="Approval comment"
                  value={remark}
                  placeholder="Comment (required to reject)"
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
