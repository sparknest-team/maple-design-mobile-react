import { useState } from "react";
import { Message } from "@maple-design/ui-react";

const DRAFT_KEY = "maple-practice-step-form-draft-en";

type FormDraft = {
  name: string;
  owner: string;
  category: string;
  budget: number;
  period: string[];
};

const people = [
  { label: "Liam (Platform Architecture)", value: "Liam" },
  { label: "Noah (Field Troubleshooting)", value: "Noah" },
  { label: "Emma (Station Operations)", value: "Emma" },
];

function readSavedDraft(): FormDraft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as FormDraft) : null;
  } catch {
    return null;
  }
}

export default function ProjectApplication({
  detailHref,
  resultHref,
}: {
  detailHref?: (id: string) => string;
  resultHref?: (id: string) => string;
} = {}) {
  const [step, setStep] = useState(0);
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const [simulateFail, setSimulateFail] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [createdKey, setCreatedKey] = useState("");
  const [savedDraft, setSavedDraft] = useState<FormDraft | null>(readSavedDraft);
  const [form, setForm] = useState<FormDraft>({
    name: "",
    owner: "Liam",
    category: "Field Operations",
    budget: 24000,
    period: ["2026-12-22", "2027-01-10"],
  });

  function saveDraft() {
    const snapshot: FormDraft = { ...form, period: [...(form.period || [])] };
    setSavedDraft(snapshot);
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(snapshot));
    } catch {
      /* Session storage may be unavailable. */
    }
    Message.success("Draft saved; restore it anytime");
  }

  function restoreDraft() {
    if (!savedDraft) return;
    setForm({ ...savedDraft, period: [...(savedDraft.period || [])] });
    Message.info("Restored previously saved draft");
  }

  function nextStep() {
    if (step === 0 && (!form.name.trim() || !form.owner)) {
      Message.warning("Enter the project name and select an owner");
      return;
    }
    if (step === 1 && (Number(form.budget) < 0 || !form.period?.length)) {
      Message.warning("Confirm the budget amount and execution dates");
      return;
    }
    setSubmitError("");
    setStep((prev) => prev + 1);
  }

  function submitForm() {
    if (simulateFail) {
      setSubmitError("Weak-network request timed out. Turn off the simulation checkbox and retry.");
      return;
    }
    setSavedDraft(null);
    try {
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* Ignore storage removal errors. */
    }
    setSubmitError("");
    setCreatedKey("P-1009");
    setStep(3);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="Mobile Multi-Step Project Request"
          showBack={false}
          footer={
            step < 3 ? (
              <MpSpace wrap size="sm">
                <MpButton size="sm" variant="outline" onClick={saveDraft}>
                  Save Draft
                </MpButton>
                {savedDraft && (
                  <MpButton size="sm" variant="outline" onClick={restoreDraft}>
                    Restore Saved Draft
                  </MpButton>
                )}
                <MpButton size="sm" variant="text" onClick={() => setRoadmapOpen(true)}>
                  View Full Workflow
                </MpButton>
              </MpSpace>
            ) : undefined
          }
        >
          Step-by-step entry, draft recovery, and in-place retry on weak networks
        </MpPageHeader>
      </MpCard>

      {step < 3 && (
        <MpCard>
          <MpSteps modelValue={step + 1}>
            <MpStep>Project Info</MpStep>
            <MpStep>Schedule & Budget</MpStep>
            <MpStep>Review & Submit</MpStep>
          </MpSteps>
        </MpCard>
      )}

      {step === 0 && (
        <MpCard
          title="Step 1: Basic Project Information"
          footer={
            <MpButton status="primary" variant="default" block onClick={nextStep}>
              Next: Schedule & Budget
            </MpButton>
          }
        >
          <MpForm model={form} layout="horizontal" labelColFlex="5.5rem" itemDivider>
            <MpFormItem label="Project Name" required>
              <MpInput
                aria-label="Project Name"
                value={form.name}
                variant="standard"
                placeholder="e.g. Hongqiao Winter Site Survey"
                clearable
                onValueChange={(val) => setForm({ ...form, name: val ?? "" })}
              />
            </MpFormItem>
            <MpFormItem label="Project Owner" required>
              <MpPeopleSelect
                aria-label="Project Owner"
                value={form.owner}
                options={people}
                placeholder="Select project owner"
                onValueChange={(val) => setForm({ ...form, owner: String(val ?? "") })}
              />
            </MpFormItem>
            <MpFormItem label="Category">
              <MpSelect
                aria-label="Category"
                value={form.category}
                options={[
                  { label: "Field Operations Initiative", value: "Field Operations" },
                  { label: "Engineering Upgrade", value: "Engineering" },
                ]}
                onValueChange={(val) => setForm({ ...form, category: String(val ?? "Field Operations") })}
              />
            </MpFormItem>
          </MpForm>
        </MpCard>
      )}

      {step === 1 && (
        <MpCard
          title="Step 2: Execution Schedule & Budget"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={nextStep}>
                Next: Review Summary
              </MpButton>
              <MpButton variant="outline" block onClick={() => setStep(0)}>
                Back
              </MpButton>
            </MpSpace>
          }
        >
          <MpForm model={form} layout="horizontal" labelColFlex="5.5rem" itemDivider>
            <MpFormItem label="Budget (USD)" required>
              <MpInputNumber
                aria-label="Budget (USD)"
                value={form.budget}
                variant="standard"
                min={0}
                step={1000}
                onValueChange={(val) => setForm({ ...form, budget: Number(val ?? 0) })}
              />
            </MpFormItem>
            <MpFormItem label="Schedule" required>
              <MpDateRange
                aria-label="Schedule"
                value={form.period}
                valueFormat="YYYY-MM-DD"
                onValueChange={(val) =>
                  setForm({
                    ...form,
                    period: Array.isArray(val) ? val.map((v) => String(v ?? "")).filter(Boolean) : [],
                  })
                }
              />
            </MpFormItem>
          </MpForm>
        </MpCard>
      )}

      {step === 2 && (
        <MpCard
          title="Step 3: Review Summary Before Submission"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={submitForm}>
                Confirm & Submit Request
              </MpButton>
              <MpButton variant="outline" block onClick={() => setStep(1)}>
                Back to Schedule & Budget
              </MpButton>
            </MpSpace>
          }
        >
          <MpSpace direction="column" block size="sm">
            {submitError && <MpAlert status="danger" title={submitError} />}
            <MpCell title="Project Name" border>{form.name}</MpCell>
            <MpCell title="Project Owner" border>{form.owner}</MpCell>
            <MpCell title="Category" border>{form.category}</MpCell>
            <MpCell title="Budget" border>{Number(form.budget).toLocaleString("en-US")} USD</MpCell>
            <MpCell title="Schedule">{form.period.join(" to ")}</MpCell>
            <MpCheckbox checked={simulateFail} onValueChange={(val) => setSimulateFail(Boolean(val))}>
              Simulate weak-network timeout failure
            </MpCheckbox>
          </MpSpace>
        </MpCard>
      )}

      {step >= 3 && (
        <MpCard>
          <MpResult
            status="success"
            title="Project Request Submitted"
            subtitle={`Order ${createdKey} generated and local draft cleared automatically`}
            extra={
              <MpSpace direction="column" block size="xs">
                {detailHref ? (
                  <MpLink data-docs-link href={detailHref(createdKey)} status="primary">
                    View Business Detail
                  </MpLink>
                ) : (
                  <MpButton status="primary" variant="default" block onClick={() => Message.info(`Open ${createdKey}`)}>
                    View Business Detail
                  </MpButton>
                )}
                {resultHref && (
                  <MpLink data-docs-link href={resultHref(createdKey)} status="primary">
                    View Receipt Page
                  </MpLink>
                )}
                <MpButton variant="outline" block onClick={() => setStep(0)}>
                  Start Another Request
                </MpButton>
              </MpSpace>
            }
          />
        </MpCard>
      )}

      <MpPopup open={roadmapOpen} placement="bottom" onOpenChange={setRoadmapOpen}>
        <MpCard
          title="Complete Request Workflow"
          footer={
            <MpButton variant="outline" block onClick={() => setRoadmapOpen(false)}>
              Got It
            </MpButton>
          }
        >
          <MpSteps orientation="vertical" modelValue={step + 1} status={step === 3 ? "finish" : "process"}>
            <MpStep description="Enter project title, business category, and field owner">
              Basic Project Information
            </MpStep>
            <MpStep description="Configure dedicated budget total and start/end dates">
              Execution Schedule & Budget
            </MpStep>
            <MpStep description="Review read-only fields with in-place retry on weak networks">
              Review Summary Before Submission
            </MpStep>
            <MpStep description="Generate formal order ID and clear session draft">
              Submission Receipt
            </MpStep>
          </MpSteps>
        </MpCard>
      </MpPopup>
    </MpSpace>
  );
}
