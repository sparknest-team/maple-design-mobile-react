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
    title: "East Grid Evening Peak Dynamic Service Fee Update",
    applicant: "Liam",
    scope: "28 Supercharge Hubs · +$0.03/kWh",
    step: 2,
    status: "pending",
    remark: "Awaiting Regional Operations Lead mobile sign-off",
  },
  {
    id: "APR-305",
    title: "Nanshan Depot Spare 100kWh Battery Pack Restock",
    applicant: "Maya",
    scope: "Budget $24,000 · Safety restock",
    step: 2,
    status: "pending",
    remark: "Depot lead verified current stock below safety threshold",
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
          ? { ...o, step: 3, status: "approved", remark: "Approved on mobile by Regional Lead and published" }
          : o,
      ),
    );
    Message.success(`Request ${current.id} approved`);
  }

  function rejectCurrent() {
    if (!reason.trim()) {
      Message.warning("Please enter a rejection reason");
      return;
    }
    setOrders((prev) =>
      prev.map((o) =>
        o.id === current.id ? { ...o, status: "rejected", remark: `Rejected: ${reason.trim()}` } : o,
      ),
    );
    setRejectOpen(false);
    setReason("");
    Message.info(`Request ${current.id} returned for revision`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="Mobile Approvals & Sign-Off">
          Vertical approval stages with full reviewer context and bottom-sheet rejection comments
        </MpPageHeader>
      </MpCard>

      <MpTabs variant="capsule" value={activeId} hideContent onValueChange={setActiveId}>
        {orders.map((item) => (
          <MpTabs.TabPane key={item.id} name={item.id} title={`${item.id} (${item.status})`} />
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
            {current.status === "approved" ? "Approved" : current.status === "rejected" ? "Rejected" : "Pending"}
          </MpTag>
        }
      >
        <MpCell title="Applicant" border>{current.applicant}</MpCell>
        <MpCell title="Impact Scope" border>{current.scope}</MpCell>
        <MpCell title="Policy Check">Passed conflict and budget verification</MpCell>
      </MpCard>

      <MpCard title="Approval Trail">
        <MpSteps
          orientation="vertical"
          modelValue={current.step}
          status={current.status === "rejected" ? "error" : current.status === "approved" ? "finish" : "process"}
        >
          <MpSteps.Step title="Request Submitted" description={`09:40 · ${current.applicant} locked baseline snapshot`} />
          <MpSteps.Step title="Regional Lead Review" description={current.remark} />
          <MpSteps.Step title="Automated Rollout" description="Archive audit receipt and notify station leads" />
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
            Reject
          </MpButton>
          <MpButton
            status="primary"
            variant="default"
            block
            disabled={current.status !== "pending"}
            onClick={approveCurrent}
          >
            Approve
          </MpButton>
        </MpSpace>
      </MpSafeArea>

      <MpPopup open={rejectOpen} placement="bottom" onOpenChange={setRejectOpen}>
        <MpCard
          title={`Reject Request · ${current.id}`}
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="danger" variant="default" block onClick={rejectCurrent}>
                Confirm Rejection
              </MpButton>
              <MpButton variant="outline" block onClick={() => setRejectOpen(false)}>
                Cancel
              </MpButton>
            </MpSpace>
          }
        >
          <MpTextarea
            aria-label="Rejection Rationale"
            value={reason}
            placeholder="Explain required revisions before resubmission"
            onValueChange={(val) => setReason(val ?? "")}
          />
        </MpCard>
      </MpPopup>
    </MpSpace>
  );
}
