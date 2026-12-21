import { useState } from "react";
import { Message } from "@maple-design/ui-react";

const DRAFT_KEY = "maple-react-practice-step-form-zh";

const peopleOptions = [
  { label: "孟帅（平台架构组）", value: "孟帅" },
  { label: "林悦（场站运营组）", value: "林悦" },
  { label: "周凯（现场排障组）", value: "周凯" },
];

export default function ProjectApplication({ resultHref }: { resultHref?: (id: string) => string } = {}) {
  const [step, setStep] = useState(1);
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const [simulateFail, setSimulateFail] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [createdId, setCreatedId] = useState("");
  const [form, setForm] = useState({
    name: "虹桥站冬季液冷超充扩容专项",
    owner: "孟帅",
    category: "现场运营专项",
    budget: 180,
    cycle: "2026-12-22 至 2027-01-15",
  });

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ step, form }));
      Message.success("草稿已保存，离开后可随时恢复");
    } catch {
      Message.warning("当前环境暂不支持本地存储");
    }
  }

  function restoreDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) {
        Message.info("暂无已保存的草稿");
        return;
      }
      const parsed = JSON.parse(raw) as { step?: number; form?: typeof form };
      if (parsed.form) setForm(parsed.form);
      if (parsed.step) setStep(parsed.step);
      Message.success("已恢复上次保存的草稿");
    } catch {
      Message.warning("草稿读取失败");
    }
  }

  function nextStep() {
    if (step === 1 && (!form.name.trim() || !form.owner)) {
      setErrorMsg("请填写完整的项目名称并选择负责人");
      return;
    }
    setErrorMsg("");
    setStep((s) => Math.min(3, s + 1));
  }

  function submitForm() {
    if (simulateFail) {
      setErrorMsg("户外弱网请求超时，您的录入内容已保留，请关闭模拟开关后直接重试");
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
          title="移动立项申请已提交"
          subtitle={`立项单号 ${createdId} 已生成并送达区域主管审批`}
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
                继续发起新立项
              </MpButton>
              {resultHref && (
                <a className="ds-md-link" data-docs-link href={resultHref(createdId)}>
                  查看办理回执页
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
          title="移动立项分步申请"
          footer={
            <MpSpace wrap size="xs">
              <MpButton size="sm" variant="outline" onClick={saveDraft}>
                保存草稿
              </MpButton>
              <MpButton size="sm" variant="outline" onClick={restoreDraft}>
                恢复草稿
              </MpButton>
              <MpButton size="sm" variant="text" onClick={() => setRoadmapOpen(true)}>
                流程说明
              </MpButton>
            </MpSpace>
          }
        >
          分步引导录入、草稿恢复与户外弱网失败原地重试
        </MpPageHeader>
      </MpCard>

      <MpCard>
        <MpSteps modelValue={step} status={errorMsg ? "error" : "process"}>
          <MpSteps.Step title="填写资料" />
          <MpSteps.Step title="周期预算" />
          <MpSteps.Step title="核对提交" />
        </MpSteps>
      </MpCard>

      {errorMsg && <MpAlert status="danger" title={errorMsg} />}

      {step === 1 && (
        <MpCard
          title="第一步：填写立项基础资料"
          footer={
            <MpButton status="primary" variant="default" block onClick={nextStep}>
              下一步：配置周期与预算
            </MpButton>
          }
        >
          <MpForm layout="horizontal" labelColFlex="5rem" itemDivider>
            <MpFormItem label="项目名称" required>
              <MpInput
                aria-label="项目名称"
                variant="standard"
                value={form.name}
                placeholder="例如：虹桥站冬季勘察专项"
                clearable
                onValueChange={(val) => setForm({ ...form, name: val ?? "" })}
              />
            </MpFormItem>
            <MpFormItem label="负责人" required>
              <MpPeopleSelect
                aria-label="负责人"
                value={form.owner}
                options={peopleOptions}
                onValueChange={(val) => setForm({ ...form, owner: String(val ?? "") })}
              />
            </MpFormItem>
            <MpFormItem label="业务类型">
              <MpRadioGroup
                aria-label="业务类型"
                editMode="direct"
                variant="enclosed"
                size="sm"
                value={form.category}
                options={["现场运营专项", "工程技改扩容"]}
                onValueChange={(val) => setForm({ ...form, category: String(val) })}
              />
            </MpFormItem>
          </MpForm>
        </MpCard>
      )}

      {step === 2 && (
        <MpCard
          title="第二步：配置预算与执行周期"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={nextStep}>
                下一步：提交前信息核对
              </MpButton>
              <MpButton variant="outline" block onClick={() => setStep(1)}>
                返回上一步
              </MpButton>
            </MpSpace>
          }
        >
          <MpForm layout="horizontal" labelColFlex="5.5rem" itemDivider>
            <MpFormItem label="预算(万元)" required>
              <MpInputNumber
                aria-label="预算额度"
                variant="standard"
                value={form.budget}
                min={10}
                max={5000}
                onValueChange={(val) => setForm({ ...form, budget: Number(val ?? 0) })}
              />
            </MpFormItem>
            <MpFormItem label="执行周期" required>
              <MpInput
                aria-label="执行周期"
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
          title="第三步：提交前汇总信息核对"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={submitForm}>
                确认无误并提交申请
              </MpButton>
              <MpButton variant="outline" block onClick={() => setStep(2)}>
                返回修改预算与周期
              </MpButton>
            </MpSpace>
          }
        >
          <MpSpace direction="column" block size="sm">
            <MpCell title="项目名称" border>{form.name}</MpCell>
            <MpCell title="项目负责人" border>{form.owner}</MpCell>
            <MpCell title="业务类型" border>{form.category}</MpCell>
            <MpCell title="预算额度" border>{form.budget} 万元</MpCell>
            <MpCell title="执行周期" border>{form.cycle}</MpCell>
            <MpCheckbox checked={simulateFail} onValueChange={(val) => setSimulateFail(Boolean(val))}>
              模拟户外弱网请求超时（验证保留现场原地重试）
            </MpCheckbox>
          </MpSpace>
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
          <MpSteps orientation="vertical" modelValue={step}>
            <MpSteps.Step title="填写立项基础资料" description="录入专项全称、业务分类与现场负责人" />
            <MpSteps.Step title="配置预算与执行周期" description="设定专项预算总额与计划施工窗口" />
            <MpSteps.Step title="提交前汇总信息核对" description="只读复核关键字段，弱网失败支持原位重试" />
          </MpSteps>
        </MpCard>
      </MpPopup>
    </MpSpace>
  );
}
