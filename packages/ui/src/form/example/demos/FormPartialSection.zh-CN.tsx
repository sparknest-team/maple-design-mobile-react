import { useState } from "react";

type Size = "xs" | "sm" | "md" | "lg" | "xl";
type EditMode = "direct" | "popup";
type SectionStyle = "heading-line" | "plain" | "outline";

const sizeOptions = (["xs", "sm", "md", "lg", "xl"] as const).map((value) => ({
  value,
  label: value.toUpperCase(),
}));
const editModeOptions = [
  { value: "direct", label: "直接编辑" },
  { value: "popup", label: "弹窗编辑" },
];
const variantOptions = [
  { value: "heading-line", label: "标题线" },
  { value: "plain", label: "仅标题" },
  { value: "outline", label: "描边分区" },
];

const eventOptions = [
  { value: "abnormal", label: "多元异常" },
  { value: "equipment", label: "设备故障" },
  { value: "network", label: "网络中断" },
  { value: "power", label: "电力中断" },
  { value: "sensor", label: "传感器告警" },
];
const levelOptions = [
  { value: "1", label: "一级" },
  { value: "2", label: "二级" },
  { value: "3", label: "三级" },
  { value: "4", label: "四级" },
  { value: "5", label: "五级" },
];
const tagsOptions = [
  { value: "review", label: "待审核" },
  { value: "urgent", label: "紧急" },
  { value: "repeat", label: "重复发生" },
  { value: "external", label: "外部协作" },
  { value: "followup", label: "待回访" },
];
const remoteOptions = [
  { value: "review", label: "复核告警" },
  { value: "logs", label: "检查日志" },
  { value: "metrics", label: "核对指标" },
  { value: "contact", label: "联系值班员" },
  { value: "dispatch", label: "派发工单" },
];
const onsiteOptions = [
  { value: "review", label: "现场核验" },
  { value: "inspect", label: "巡检设备" },
  { value: "isolate", label: "隔离故障" },
  { value: "replace", label: "更换部件" },
  { value: "retest", label: "恢复测试" },
];
const skillOptions = ["L1", "L2", "L3", "L4", "L5"].map((value) => ({ value, label: value }));
const certificateOptions = [
  { value: "electric", label: "低压电工证" },
  { value: "entry", label: "进仓许可" },
  { value: "height", label: "登高证" },
  { value: "high", label: "高压电工证" },
  { value: "welding", label: "焊接作业证" },
];

export default function FormPartialSection() {
  const [size, setSize] = useState<Size>("md");
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [variant, setVariant] = useState<SectionStyle>("heading-line");
  const [itemDivider, setItemDivider] = useState(true);
  const [showDetails, setShowDetails] = useState(true);
  const [showMarker, setShowMarker] = useState(true);
  const [model, setModel] = useState({
    event: "",
    level: "3",
    tags: [] as string[],
    remote: ["review"],
    onsite: ["review"],
    safety: "",
    points: "1",
    skill: "L3",
    certificates: ["electric", "entry", "height", "high"],
  });

  const toStrings = (v: unknown) => (Array.isArray(v) ? v.map(String) : []);

  return (
    <div>
      <MpForm layout="vertical" editMode="direct">
        <MpFormItem label="表单尺寸">
          <MpRadioGroup
            value={size}
            options={sizeOptions}
            aria-label="表单尺寸"
            onValueChange={(v) => {
              if (v === "xs" || v === "sm" || v === "md" || v === "lg" || v === "xl") setSize(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="编辑模式">
          <MpRadioGroup
            value={editMode}
            options={editModeOptions}
            aria-label="编辑模式"
            onValueChange={(v) => {
              if (v === "direct" || v === "popup") setEditMode(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="分组风格">
          <MpRadioGroup
            value={variant}
            options={variantOptions}
            aria-label="分组风格"
            onValueChange={(v) => {
              if (v === "heading-line" || v === "plain" || v === "outline") setVariant(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="展示选项">
          <MpSpace wrap>
            <MpCheckbox checked={itemDivider} onValueChange={(v) => setItemDivider(v === true)}>
              字段分割线
            </MpCheckbox>
            <MpCheckbox checked={showDetails} onValueChange={(v) => setShowDetails(v === true)}>
              显示处置要点
            </MpCheckbox>
            <MpCheckbox checked={showMarker} onValueChange={(v) => setShowMarker(v === true)}>
              显示标题标记
            </MpCheckbox>
          </MpSpace>
        </MpFormItem>
      </MpForm>
      <p>切换风格会保留已填内容。描边分区使用外框表示分组范围。</p>

      <MpForm
        size={size}
        itemDivider={itemDivider}
        model={model}
        layout="horizontal"
        labelColFlex="7rem"
        editMode={editMode}
      >
        <MpFormItem field="event" rules={[(value) => Boolean(value) || "请选择事件类型"]} label="事件类型" required>
          <MpSelect
            value={model.event}
            clearable
            options={eventOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, event: typeof v === "string" ? v : "" }))}
          />
        </MpFormItem>
        <MpFormItem field="level" rules={[(value) => Boolean(value) || "请选择事件级别"]} label="事件级别" required>
          <MpSelect
            value={model.level}
            options={levelOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, level: typeof v === "string" ? v : "" }))}
          />
        </MpFormItem>
        <MpFormItem field="tags" label="标签">
          <MpSelect
            value={model.tags}
            multiple
            options={tagsOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, tags: toStrings(v) }))}
          />
        </MpFormItem>
        <MpFormItem field="remote" label="远程处置SOP">
          <MpSelect
            value={model.remote}
            clearable
            multiple
            options={remoteOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, remote: toStrings(v) }))}
          />
        </MpFormItem>

        <MpSection title="现场处置" variant={variant} showMarker={showMarker}>
          <MpFormItem field="onsite" label="现场处置SOP">
            <MpSelect
              value={model.onsite}
              multiple
              options={onsiteOptions}
              onValueChange={(v) => setModel((prev) => ({ ...prev, onsite: toStrings(v) }))}
            />
          </MpFormItem>
          <MpFormItem
            field="safety"
            required
            rules={[(value) => Boolean(String(value ?? "").trim()) || "请填写安全须知"]}
            label="安全须知"
          >
            <MpTextarea
              value={model.safety}
              maxLength={200}
              showWordLimit
              onValueChange={(v) => setModel((prev) => ({ ...prev, safety: v ?? "" }))}
            />
          </MpFormItem>
          {showDetails && (
            <MpFormItem field="points" label="处置要点">
              <MpTextarea
                value={model.points}
                maxLength={200}
                showWordLimit
                onValueChange={(v) => setModel((prev) => ({ ...prev, points: v ?? "" }))}
              />
            </MpFormItem>
          )}
        </MpSection>
        {variant !== "outline" && <MpDivider />}

        <MpFormItem field="skill" label="技能等级">
          <MpSelect
            value={model.skill}
            options={skillOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, skill: typeof v === "string" ? v : "" }))}
          />
        </MpFormItem>
        <MpFormItem field="certificates" label="作业证">
          <MpSelect
            value={model.certificates}
            multiple
            options={certificateOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, certificates: toStrings(v) }))}
          />
        </MpFormItem>
        <MpButton htmlType="submit" status="primary">提交</MpButton>
      </MpForm>
    </div>
  );
}
