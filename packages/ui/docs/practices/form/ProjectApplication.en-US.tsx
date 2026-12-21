import { useState } from "react";
import { Message } from "@maple-design/ui-react";

const DRAFT_KEY = "maple-react-practice-step-form-en";

const peopleOptions = [
  { label: "Liam (Platform Architecture)", value: "Liam" },
  { label: "Maya (Station Operations)", value: "Maya" },
  { label: "Noah (Field Response)", value: "Noah" },
];

export default function ProjectApplication({ resultHref }: { resultHref?: (id: string) => string } = {}) {
  const [step, setStep] = useState(1);
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const [simulateFail, setSimulateFail] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [createdId, setCreatedId] = useState("");
  const [form, setForm] = useState({
    name: "Hongqiao Winter Supercharge Expansion",
    owner: "Liam",
    category: "Field Operations",
    budget: 180,
    cycle: "2026-12-22 to 2027-01-15",
  });

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ step, form }));
      Message.success("Draft saved locally");
    } catch {
      Message.warning("Local storage is unavailable in this environment");
    }
  }

  function restoreDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) {
        Message.info("No saved draft found");
        return;
      }
      const parsed = JSON.parse(raw) as { step?: number; form?: typeof form };
      if (parsed.form) setForm(parsed.form);
      if (parsed.step) setStep(parsed.step);
      Message.success("Saved draft restored");
    } catch {
      Message.warning("Unable to read saved draft");
    }
  }

  function nextStep() {
    if (step === 1 && (!form.name.trim() || !form.owner)) {
      setErrorMsg("Please fill in Project Title and select a Lead Owner");
      return;
    }
    setErrorMsg("");
    setStep((s) => Math.min(3, s + 1));
  }

  function submitForm() {
    if (simulateFail) {
      setErrorMsg("Weak-network request timed out. Your entries are preserved—disable failure simulation and retry.");
      return;
    }
    setErrorMsg("");
    setCreatedId("APPLY-2026-309");
  }

  if (createdId) {
    return (
      <MpCard>
        <MpResult
          status="success"
          title="Mobile Proposal Submitted"
          subtitle={`Reference ${createdId} created and routed to Regional Lead`}
          extra={
            <MpSpace direction="column" block size="xs">
              <MpButton
                status="primary"
                variant="default"
                block
                onClick={() => {
                  setCreatedId("");
                  setStep(1);
                }}
              >
                Start New Proposal
              </MpButton>
              {resultHref && (
                <a className="ds-md-link" data-docs-link href={resultHref(createdId)}>
                  View Receipt Page
                </a>
              )}
            </MpSpace>
          }
        />
      </MpCard>
    );
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="Mobile Step Proposal"
          footer={
            <MpSpace wrap size="xs">
              <MpButton size="sm" variant="outline" onClick={saveDraft}>
                Save Draft
              </MpButton>
              <MpButton size="sm" variant="outline" onClick={restoreDraft}>
                Restore Draft
              </MpButton>
              <MpButton size="sm" variant="text" onClick={() => setRoadmapOpen(true)}>
                Full Roadmap
              </MpButton>
            </MpSpace>
          }
        >
          3-step mobile wizard with draft recovery and weak-network retry
        </MpPageHeader>
      </MpCard>

      <MpCard>
        <MpSteps modelValue={step} status={errorMsg ? "error" : "process"}>
          <MpSteps.Step title="Base Info" />
          <MpSteps.Step title="Budget" />
          <MpSteps.Step title="Review" />
        </MpSteps>
      </MpCard>

      {errorMsg && <MpAlert status="danger" title={errorMsg} />}

      {step === 1 && (
        <MpCard
          title="Step 1: Project Base Info"
          footer={
            <MpButton status="primary" variant="default" block onClick={nextStep}>
              Next: Budget & Schedule
            </MpButton>
          }
        >
          <MpForm layout="horizontal" labelColFlex="5.5rem" itemDivider>
            <MpFormItem label="Project Title" required>
              <MpInput
                aria-label="Project Title"
                variant="standard"
                value={form.name}
                placeholder="e.g. Hongqiao Winter Expansion"
                clearable
                onValueChange={(val) => setForm({ ...form, name: val ?? "" })}
              />
            </MpFormItem>
            <MpFormItem label="Lead Owner" required>
              <MpPeopleSelect
                aria-label="Lead Owner"
                value={form.owner}
                options={peopleOptions}
                onValueChange={(val) => setForm({ ...form, owner: String(val ?? "") })}
              />
            </MpFormItem>
            <MpFormItem label="Category">
              <MpRadioGroup
                aria-label="Category"
                editMode="direct"
                variant="enclosed"
                size="sm"
                value={form.category}
                options={["Field Operations", "Grid Upgrade"]}
                onValueChange={(val) => setForm({ ...form, category: String(val) })}
              />
            </MpFormItem>
          </MpForm>
        </MpCard>
      )}

      {step === 2 && (
        <MpCard
          title="Step 2: Budget & Schedule"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={nextStep}>
                Next: Review Summary
              </MpButton>
              <MpButton variant="outline" block onClick={() => setStep(1)}>
                Back
              </MpButton>
            </MpSpace>
          }
        >
          <MpForm layout="horizontal" labelColFlex="5.5rem" itemDivider>
            <MpFormItem label="Budget ($k)" required>
              <MpInputNumber
                aria-label="Estimated Budget"
                variant="standard"
                value={form.budget}
                min={10}
                max={5000}
                onValueChange={(val) => setForm({ ...form, budget: Number(val ?? 0) })}
              />
            </MpFormItem>
            <MpFormItem label="Window" required>
              <MpInput
                aria-label="Schedule Window"
                variant="standard"
                value={form.cycle}
                onValueChange={(val) => setForm({ ...form, cycle: val ?? "" })}
              />
            </MpFormItem>
          </MpForm>
        </MpCard>
      )}

      {step === 3 && (
        <MpCard
          title="Step 3: Pre-Submit Review"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={submitForm}>
                Confirm & Submit Proposal
              </MpButton>
              <MpButton variant="outline" block onClick={() => setStep(2)}>
                Back to Budget
              </MpButton>
            </MpSpace>
          }
        >
          <MpSpace direction="column" block size="sm">
            <MpCell title="Project Title" border>{form.name}</MpCell>
            <MpCell title="Lead Owner" border>{form.owner}</MpCell>
            <MpCell title="Category" border>{form.category}</MpCell>
            <MpCell title="Budget" border>${form.budget}k</MpCell>
            <MpCell title="Window" border>{form.cycle}</MpCell>
            <MpCheckbox checked={simulateFail} onValueChange={(val) => setSimulateFail(Boolean(val))}>
              Simulate weak-network timeout (verify in-place retry)
            </MpCheckbox>
          </MpSpace>
        </MpCard>
      )}

      <MpPopup open={roadmapOpen} placement="bottom" onOpenChange={setRoadmapOpen}>
        <MpCard
          title="Proposal Workflow Guide"
          footer={
            <MpButton variant="outline" block onClick={() => setRoadmapOpen(false)}>
              Got It
            </MpButton>
          }
        >
          <MpSteps orientation="vertical" modelValue={step}>
            <MpSteps.Step title="Project Base Info" description="Enter full project title, category, and field owner" />
            <MpSteps.Step title="Budget & Schedule" description="Configure CapEx budget and target execution window" />
            <MpSteps.Step title="Pre-Submit Review" description="Verify summary cells with non-destructive retry protection" />
          </MpSteps>
        </MpCard>
      </MpPopup>
    </MpSpace>
  );
}
