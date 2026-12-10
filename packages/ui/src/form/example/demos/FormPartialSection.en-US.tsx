import { useState } from "react";

type Size = "xs" | "sm" | "md" | "lg" | "xl";
type EditMode = "direct" | "popup";
type SectionStyle = "heading-line" | "plain" | "outline";

const sizeOptions = (["xs", "sm", "md", "lg", "xl"] as const).map((value) => ({
  value,
  label: value.toUpperCase(),
}));
const editModeOptions = [
  { value: "direct", label: "Direct" },
  { value: "popup", label: "Popup" },
];
const variantOptions = [
  { value: "heading-line", label: "Heading line" },
  { value: "plain", label: "Title only" },
  { value: "outline", label: "Outlined section" },
];

const eventOptions = [
  { value: "abnormal", label: "Multiple anomalies" },
  { value: "equipment", label: "Equipment failure" },
  { value: "network", label: "Network outage" },
  { value: "power", label: "Power outage" },
  { value: "sensor", label: "Sensor alert" },
];
const levelOptions = [
  { value: "1", label: "Level 1" },
  { value: "2", label: "Level 2" },
  { value: "3", label: "Level 3" },
  { value: "4", label: "Level 4" },
  { value: "5", label: "Level 5" },
];
const tagsOptions = [
  { value: "review", label: "Pending review" },
  { value: "urgent", label: "Urgent" },
  { value: "repeat", label: "Recurring" },
  { value: "external", label: "External support" },
  { value: "followup", label: "Follow-up needed" },
];
const remoteOptions = [
  { value: "review", label: "Review alert" },
  { value: "logs", label: "Inspect logs" },
  { value: "metrics", label: "Check metrics" },
  { value: "contact", label: "Contact operator" },
  { value: "dispatch", label: "Dispatch work order" },
];
const onsiteOptions = [
  { value: "review", label: "Verify onsite" },
  { value: "inspect", label: "Inspect equipment" },
  { value: "isolate", label: "Isolate fault" },
  { value: "replace", label: "Replace part" },
  { value: "retest", label: "Test recovery" },
];
const skillOptions = ["L1", "L2", "L3", "L4", "L5"].map((value) => ({ value, label: value }));
const certificateOptions = [
  { value: "electric", label: "Low voltage" },
  { value: "entry", label: "Entry permit" },
  { value: "height", label: "Work at height" },
  { value: "high", label: "High voltage" },
  { value: "welding", label: "Welding permit" },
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
        <MpFormItem label="Form size">
          <MpRadioGroup
            value={size}
            options={sizeOptions}
            aria-label="Form size"
            onValueChange={(v) => {
              if (v === "xs" || v === "sm" || v === "md" || v === "lg" || v === "xl") setSize(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="Edit mode">
          <MpRadioGroup
            value={editMode}
            options={editModeOptions}
            aria-label="Edit mode"
            onValueChange={(v) => {
              if (v === "direct" || v === "popup") setEditMode(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="Section style">
          <MpRadioGroup
            value={variant}
            options={variantOptions}
            aria-label="Section style"
            onValueChange={(v) => {
              if (v === "heading-line" || v === "plain" || v === "outline") setVariant(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="Display options">
          <MpSpace wrap>
            <MpCheckbox checked={itemDivider} onValueChange={(v) => setItemDivider(v === true)}>
              Item dividers
            </MpCheckbox>
            <MpCheckbox checked={showDetails} onValueChange={(v) => setShowDetails(v === true)}>
              Show key points
            </MpCheckbox>
            <MpCheckbox checked={showMarker} onValueChange={(v) => setShowMarker(v === true)}>
              Title marker
            </MpCheckbox>
          </MpSpace>
        </MpFormItem>
      </MpForm>
      <p>Switching styles preserves your entries. An outlined section uses its border to mark the section boundary.</p>

      <MpForm
        size={size}
        itemDivider={itemDivider}
        model={model}
        layout="horizontal"
        labelColFlex="7rem"
        editMode={editMode}
      >
        <MpFormItem field="event" rules={[(value) => Boolean(value) || "Select an event type"]} label="Event type" required>
          <MpSelect
            value={model.event}
            clearable
            options={eventOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, event: typeof v === "string" ? v : "" }))}
          />
        </MpFormItem>
        <MpFormItem field="level" rules={[(value) => Boolean(value) || "Select an event level"]} label="Event level" required>
          <MpSelect
            value={model.level}
            options={levelOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, level: typeof v === "string" ? v : "" }))}
          />
        </MpFormItem>
        <MpFormItem field="tags" label="Tags">
          <MpSelect
            value={model.tags}
            multiple
            options={tagsOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, tags: toStrings(v) }))}
          />
        </MpFormItem>
        <MpFormItem field="remote" label="Remote SOP">
          <MpSelect
            value={model.remote}
            clearable
            multiple
            options={remoteOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, remote: toStrings(v) }))}
          />
        </MpFormItem>

        <MpSection title="Onsite handling" variant={variant} showMarker={showMarker}>
          <MpFormItem field="onsite" label="Onsite SOP">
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
            rules={[(value) => Boolean(String(value ?? "").trim()) || "Enter the safety notice"]}
            label="Safety notice"
          >
            <MpTextarea
              value={model.safety}
              maxLength={200}
              showWordLimit
              onValueChange={(v) => setModel((prev) => ({ ...prev, safety: v ?? "" }))}
            />
          </MpFormItem>
          {showDetails && (
            <MpFormItem field="points" label="Key points">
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

        <MpFormItem field="skill" label="Skill level">
          <MpSelect
            value={model.skill}
            options={skillOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, skill: typeof v === "string" ? v : "" }))}
          />
        </MpFormItem>
        <MpFormItem field="certificates" label="Certificates">
          <MpSelect
            value={model.certificates}
            multiple
            options={certificateOptions}
            onValueChange={(v) => setModel((prev) => ({ ...prev, certificates: toStrings(v) }))}
          />
        </MpFormItem>
        <MpButton htmlType="submit" status="primary">Submit</MpButton>
      </MpForm>
    </div>
  );
}
