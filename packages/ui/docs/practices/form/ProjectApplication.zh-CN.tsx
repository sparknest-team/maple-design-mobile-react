import { useState } from "react";
import { Message } from "@maple-design/ui-react";

const DRAFT_KEY = "maple-practice-step-form-draft-zh";

type FormDraft = {
  name: string;
  owner: string;
  category: string;
  budget: number;
  period: string[];
};

const people = [
  { label: "孟帅（平台架构组）", value: "孟帅" },
  { label: "吴甲明（现场排障组）", value: "吴甲明" },
  { label: "陈琳（场站运营组）", value: "陈琳" },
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
    owner: "孟帅",
    category: "现场运营",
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
    Message.success("草稿已保存，离开后可随时恢复");
  }

  function restoreDraft() {
    if (!savedDraft) return;
    setForm({ ...savedDraft, period: [...(savedDraft.period || [])] });
    Message.info("已恢复上次保存的草稿");
  }

  function nextStep() {
    if (step === 0 && (!form.name.trim() || !form.owner)) {
      Message.warning("请填写完整的项目名称并选择负责人");
      return;
    }
    if (step === 1 && (Number(form.budget) < 0 || !form.period?.length)) {
      Message.warning("请确认预算金额与执行起止日期");
      return;
    }
    setSubmitError("");
    setStep((prev) => prev + 1);
  }

  function submitForm() {
    if (simulateFail) {
      setSubmitError("弱网请求超时，关闭模拟开关后可直接重试提交");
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
          title="移动立项分步申请"
          showBack={false}
          footer={
            step < 3 ? (
              <MpSpace wrap size="sm">
                <MpButton size="sm" variant="outline" onClick={saveDraft}>
                  保存草稿
                </MpButton>
                {savedDraft && (
                  <MpButton size="sm" variant="outline" onClick={restoreDraft}>
                    恢复已存草稿
                  </MpButton>
                )}
                <MpButton size="sm" variant="text" onClick={() => setRoadmapOpen(true)}>
                  查看完整流程说明
                </MpButton>
              </MpSpace>
            ) : undefined
          }
        >
          分步录入、草稿恢复与弱网失败就地重试
        </MpPageHeader>
      </MpCard>

      {step < 3 && (
        <MpCard>
          <MpSteps modelValue={step + 1}>
            <MpStep>填写资料</MpStep>
            <MpStep>周期预算</MpStep>
            <MpStep>核对提交</MpStep>
          </MpSteps>
        </MpCard>
      )}

      {step === 0 && (
        <MpCard
          title="第一步：填写立项基础资料"
          footer={
            <MpButton status="primary" variant="default" block onClick={nextStep}>
              下一步：配置周期与预算
            </MpButton>
          }
        >
          <MpForm model={form} layout="horizontal" labelColFlex="5rem" itemDivider>
            <MpFormItem label="项目名称" required>
              <MpInput
                aria-label="项目名称"
                value={form.name}
                variant="standard"
                placeholder="例如：虹桥站冬季勘察专项"
                clearable
                onValueChange={(val) => setForm({ ...form, name: val ?? "" })}
              />
            </MpFormItem>
            <MpFormItem label="项目负责人" required>
              <MpPeopleSelect
                aria-label="项目负责人"
                value={form.owner}
                options={people}
                placeholder="选择项目负责人"
                onValueChange={(val) => setForm({ ...form, owner: String(val ?? "") })}
              />
            </MpFormItem>
            <MpFormItem label="业务类型">
              <MpSelect
                aria-label="业务类型"
                value={form.category}
                options={[
                  { label: "现场运营专项", value: "现场运营" },
                  { label: "工程研发改造", value: "工程研发" },
                ]}
                onValueChange={(val) => setForm({ ...form, category: String(val ?? "现场运营") })}
              />
            </MpFormItem>
          </MpForm>
        </MpCard>
      )}

      {step === 1 && (
        <MpCard
          title="第二步：配置执行周期与预算"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={nextStep}>
                下一步：提交前信息核对
              </MpButton>
              <MpButton variant="outline" block onClick={() => setStep(0)}>
                返回上一步
              </MpButton>
            </MpSpace>
          }
        >
          <MpForm model={form} layout="horizontal" labelColFlex="5rem" itemDivider>
            <MpFormItem label="预算金额" required>
              <MpInputNumber
                aria-label="预算金额"
                value={form.budget}
                variant="standard"
                min={0}
                step={1000}
                onValueChange={(val) => setForm({ ...form, budget: Number(val ?? 0) })}
              />
            </MpFormItem>
            <MpFormItem label="执行周期" required>
              <MpDateRange
                aria-label="执行周期"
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
          title="第三步：提交前汇总信息核对"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={submitForm}>
                确认无误并提交申请
              </MpButton>
              <MpButton variant="outline" block onClick={() => setStep(1)}>
                返回修改周期与预算
              </MpButton>
            </MpSpace>
          }
        >
          <MpSpace direction="column" block size="sm">
            {submitError && <MpAlert status="danger" title={submitError} />}
            <MpCell title="项目名称" border>{form.name}</MpCell>
            <MpCell title="项目负责人" border>{form.owner}</MpCell>
            <MpCell title="业务类型" border>{form.category}</MpCell>
            <MpCell title="预算金额" border>{Number(form.budget).toLocaleString("zh-CN")} 元</MpCell>
            <MpCell title="执行周期">{form.period.join(" 至 ")}</MpCell>
            <MpCheckbox checked={simulateFail} onValueChange={(val) => setSimulateFail(Boolean(val))}>
              模拟户外弱网请求超时失败
            </MpCheckbox>
          </MpSpace>
        </MpCard>
      )}

      {step >= 3 && (
        <MpCard>
          <MpResult
            status="success"
            title="立项申请已提交"
            subtitle={`单据编号 ${createdKey} 已生成并自动清理本地草稿`}
            extra={
              <MpSpace direction="column" block size="xs">
                {detailHref ? (
                  <MpLink data-docs-link href={detailHref(createdKey)} status="primary">
                    查看业务详情页
                  </MpLink>
                ) : (
                  <MpButton status="primary" variant="default" block onClick={() => Message.info(`查看 ${createdKey}`)}>
                    查看业务详情页
                  </MpButton>
                )}
                {resultHref && (
                  <MpLink data-docs-link href={resultHref(createdKey)} status="primary">
                    查看办理回执页
                  </MpLink>
                )}
                <MpButton variant="outline" block onClick={() => setStep(0)}>
                  继续发起新申请
                </MpButton>
              </MpSpace>
            }
          />
        </MpCard>
      )}

      <MpPopup open={roadmapOpen} placement="bottom" onOpenChange={setRoadmapOpen}>
        <MpCard
          title="立项申请完整流程说明"
          footer={
            <MpButton variant="outline" block onClick={() => setRoadmapOpen(false)}>
              我知道了
            </MpButton>
          }
        >
          <MpSteps orientation="vertical" modelValue={step + 1} status={step === 3 ? "finish" : "process"}>
            <MpStep description="录入项目全称、归属业务线与现场负责人">填写立项基础资料</MpStep>
            <MpStep description="设定专项预算总额与计划起止日期区间">配置执行周期与预算</MpStep>
            <MpStep description="只读复核关键字段，弱网失败支持原位重试">提交前汇总信息核对</MpStep>
            <MpStep description="生成正式立项单号并清理会话草稿">查看申请办理结果回执</MpStep>
          </MpSteps>
        </MpCard>
      </MpPopup>
    </MpSpace>
  );
}
