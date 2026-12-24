import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";
import type { UploadFileItem, UploadListType } from "@maple-design/ui-react/upload";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["outline", "filled", "standard"] as const;
const switchVariants = ["default", "outline", "tonal", "line"] as const;
const listTypes: readonly UploadListType[] = ["text", "picture", "picture-card"];

const options = [
  { value: "beijing", label: "Beijing" },
  { value: "shanghai", label: "Shanghai" },
];
const cascaderOptions = [{ value: "china", label: "China", children: options }];
const selectedOptions = [
  ...options,
  {
    value: "long",
    label: "A very long selected option label for overflow comparison — full text preview keeps the selected value unchanged.",
  },
];
const selectedCascaderOptions = [{ value: "china", label: "China", children: selectedOptions }];

const formCities = [
  { value: "shanghai", label: "Shanghai" },
  { value: "beijing", label: "Beijing" },
  { value: "disabled", label: "Unavailable city", disabled: true },
];
const regions = [{ value: "china", label: "China", children: formCities }];

const sampleImage =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120"><rect width="160" height="120" fill="#5865a8"/><circle cx="80" cy="60" r="32" fill="#dce4ff"/></svg>',
  );

function createFiles(): UploadFileItem[] {
  return [
    { uid: "image", name: "Completed image.svg", type: "image/svg+xml", url: sampleImage, size: 4096, status: "success", percent: 100 },
    { uid: "video", name: "Preview video.mp4", type: "video/mp4", duration: 125, size: 8192, status: "success", percent: 100 },
    { uid: "pending", name: "Uploading.txt", size: 1024, status: "uploading", percent: 42 },
    { uid: "error", name: "Upload failed.txt", size: 2048, status: "error", percent: 0 },
  ];
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  alignItems: "start",
  gap: "24px 16px",
} as const;

const labelStyle = { margin: "0 0 12px", fontSize: 14, lineHeight: "20px" } as const;

export default function ThemeStates() {
  const [family, setFamily] = useState<"default" | "firefly">("firefly");
  const [dark, setDark] = useState(false);

  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("outline");
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);

  const [formVariant, setFormVariant] = useState<(typeof variants)[number]>("outline");
  const [editMode, setEditMode] = useState<"direct" | "popup">("direct");
  const [state, setState] = useState<"normal" | "disabled" | "readonly" | "error">("normal");
  const [switches, setSwitches] = useState({ default: true, outline: true, tonal: true, line: true });
  const [uploads, setUploads] = useState<Record<UploadListType, UploadFileItem[]>>(() => ({
    text: createFiles(),
    picture: createFiles(),
    "picture-card": createFiles(),
  }));

  const flags = {
    disabled: state === "disabled",
    readOnly: state === "readonly",
    status: state === "error" ? ("danger" as const) : undefined,
  };

  return (
    <section aria-label="More theme comparisons">
      <MpSpace wrap align="center" size={12} style={{ marginBottom: 12 }}>
        <MpRadioGroup
          aria-label="Preset brand"
          variant="enclosed"
          size="sm"
          value={family}
          options={[
            { label: "Default", value: "default" },
            { label: "Firefly", value: "firefly" },
          ]}
          onValueChange={next => setFamily(next === "default" ? "default" : "firefly")}
        />
        <MpCheckbox checked={dark} onValueChange={next => setDark(next === true)}>
          Dark mode
        </MpCheckbox>
      </MpSpace>

      <MpThemeProvider
        theme={Themes[family][dark ? "dark" : "light"]}
        style={{
          padding: 12,
          borderRadius: 12,
          border: "1px solid var(--mp-sys-color-border-default)",
          background: "var(--mp-sys-color-surface-page)",
          color: "var(--mp-sys-color-content-primary)",
        }}
      >
        <MpCollapse>
          <MpCollapseItem title="Field variants, sizes and states" name="fields">
            <p>Compare outlined, filled and underlined fields at different sizes. Toggle disabled, read-only and error states.</p>
            <section aria-label="Form control size comparison" style={{ display: "grid", gap: 24 }}>
              <MpSpace wrap size={12}>
                <MpRadioGroup
                  value={size}
                  editMode="direct"
                  aria-label="Comparison size"
                  onValueChange={next => {
                    const match = sizes.find(item => item === next);
                    if (match) setSize(match);
                  }}
                >
                  {sizes.map(item => (
                    <MpRadio key={item} editMode="direct" value={item}>{item}</MpRadio>
                  ))}
                </MpRadioGroup>
                <MpRadioGroup
                  value={variant}
                  editMode="direct"
                  aria-label="Comparison variant"
                  onValueChange={next => {
                    const match = variants.find(item => item === next);
                    if (match) setVariant(match);
                  }}
                >
                  {variants.map(item => (
                    <MpRadio key={item} editMode="direct" value={item}>{item}</MpRadio>
                  ))}
                </MpRadioGroup>
              </MpSpace>
              <MpSpace wrap>
                <MpCheckbox checked={disabled} editMode="direct" onValueChange={next => setDisabled(next === true)}>Disabled</MpCheckbox>
                <MpCheckbox checked={readonly} editMode="direct" onValueChange={next => setReadonly(next === true)}>Read-only</MpCheckbox>
                <MpCheckbox checked={error} editMode="direct" onValueChange={next => setError(next === true)}>Error</MpCheckbox>
              </MpSpace>
              <div style={gridStyle}>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>Input</p>
                  <MpInput disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder="Input" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>Textarea</p>
                  <MpTextarea defaultValue="Textarea value" disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder="Textarea" rows={2} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>Button</p>
                  <MpButton size={size} variant="outline">Button</MpButton>
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>Select</p>
                  <MpSelect disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} options={options} placeholder="Select" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>Date</p>
                  <MpDate disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder="Date" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>Time</p>
                  <MpTime disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder="Time" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>InputNumber</p>
                  <MpInputNumber disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder="Number" style={{ width: "100%" }} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>AutoComplete</p>
                  <MpAutoComplete disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} options={options} placeholder="AutoComplete" style={{ width: "100%" }} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>Cascader</p>
                  <MpCascader disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} options={cascaderOptions} placeholder="Cascader" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>DateRange</p>
                  <MpDateRange disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder={["Start", "End"]} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>TimeRange</p>
                  <MpTimeRange disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder={["Start", "End"]} />
                </div>
              </div>

              <section aria-label="Selected control size comparison" style={{ display: "grid", gap: 16 }}>
                <MpSpace wrap align="center" size={12}>
                  <span>Populated and clearable fields with single-line multiple selection</span>
                  <MpButton size="sm" variant="outline" onClick={() => setRevision(n => n + 1)}>
                    Restore selection
                  </MpButton>
                </MpSpace>
                <div key={revision} style={gridStyle}>
                  <div style={{ minWidth: 0 }}>
                    <p style={labelStyle}>Input · clearable</p>
                    <MpInput defaultValue="Beijing" disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} clearable />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={labelStyle}>Select · clearable</p>
                    <MpSelect defaultValue="beijing" disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} options={selectedOptions} clearable />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={labelStyle}>Select · multiple / nowrap</p>
                    <MpSelect defaultValue={["long", "beijing", "shanghai"]} disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} options={selectedOptions} multiple tagNowrap clearable />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={labelStyle}>Cascader · multiple / nowrap</p>
                    <MpCascader defaultValue={["long", "beijing", "shanghai"]} disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} options={selectedCascaderOptions} multiple tagNowrap clearable />
                  </div>
                </div>
              </section>
            </section>
          </MpCollapseItem>

          <MpCollapseItem title="Selection, switches and uploads" name="selection">
            <p>Check selection, loading and attachments. Uploads are simulated locally.</p>
            <section aria-label="Selection and upload states">
              <MpSpace direction="column" block size={12}>
                <MpRadioGroup
                  value={formVariant}
                  editMode="direct"
                  aria-label="Field variant comparison"
                  onValueChange={next => {
                    const match = variants.find(v => v === next);
                    if (match) setFormVariant(match);
                  }}
                >
                  {variants.map(v => (
                    <MpRadio key={v} editMode="direct" value={v}>{v}</MpRadio>
                  ))}
                </MpRadioGroup>
                <MpRadioGroup
                  value={editMode}
                  editMode="direct"
                  aria-label="Editing mode comparison"
                  onValueChange={next => setEditMode(next === "popup" ? "popup" : "direct")}
                >
                  <MpRadio editMode="direct" value="direct">direct inline</MpRadio>
                  <MpRadio editMode="direct" value="popup">popup layer</MpRadio>
                </MpRadioGroup>
                <MpRadioGroup
                  value={state}
                  editMode="direct"
                  aria-label="Interaction state comparison"
                  onValueChange={next => {
                    if (next === "normal" || next === "disabled" || next === "readonly" || next === "error") setState(next);
                  }}
                >
                  <MpRadio editMode="direct" value="normal">Normal</MpRadio>
                  <MpRadio editMode="direct" value="disabled">Disabled</MpRadio>
                  <MpRadio editMode="direct" value="readonly">Read-only</MpRadio>
                  <MpRadio editMode="direct" value="error">Error</MpRadio>
                </MpRadioGroup>
              </MpSpace>

              <h4>Select / Cascader: Single and multiple selection, search and disabled options</h4>
              <MpSpace direction="column" block size={12}>
                <MpSelect defaultValue="shanghai" {...flags} variant={formVariant} editMode={editMode} options={formCities} filterable clearable placeholder="Select one city" aria-label="City single selection" />
                <MpSelect defaultValue={["shanghai", "beijing"]} {...flags} variant={formVariant} editMode={editMode} options={formCities} multiple filterable clearable placeholder="Select multiple cities" aria-label="City multiple selection" />
                <MpCascader defaultValue="shanghai" {...flags} variant={formVariant} editMode={editMode} options={regions} filterable clearable placeholder="Select one region" aria-label="Region single selection" />
                <MpCascader defaultValue={["shanghai", "beijing"]} {...flags} variant={formVariant} editMode={editMode} options={regions} multiple filterable clearable placeholder="Select multiple regions" aria-label="Region multiple selection" />
              </MpSpace>

              <h4>Dates, date and time, time and ranges</h4>
              <MpSpace direction="column" block size={12}>
                <MpDate defaultValue="2026-10-26" {...flags} variant={formVariant} editMode={editMode} clearable placeholder="Date" aria-label="Date state" />
                <MpDate defaultValue="2026-10-26 14:30:00" {...flags} variant={formVariant} editMode={editMode} showTime clearable placeholder="Date and time" aria-label="Date and time state" />
                <MpTime defaultValue="14:30:00" {...flags} variant={formVariant} editMode={editMode} clearable placeholder="Time" aria-label="Time state" />
                <MpDateRange defaultValue={["2026-10-26", "2026-11-03"]} {...flags} variant={formVariant} editMode={editMode} clearable aria-label="Date range state" />
                <MpTimeRange defaultValue={["09:00:00", "18:00:00"]} {...flags} variant={formVariant} editMode={editMode} clearable aria-label="Time range state" />
              </MpSpace>

              <h4>Checkbox and Radio</h4>
              <MpSpace direction="column" block size={12}>
                <MpCheckboxGroup defaultValue={["selected"]} {...flags} editMode="direct" aria-label="Checkbox group state">
                  <MpCheckbox editMode="direct" value="empty">Unselected</MpCheckbox>
                  <MpCheckbox editMode="direct" value="selected">Selected</MpCheckbox>
                </MpCheckboxGroup>
                <MpCheckbox {...flags} indeterminate editMode="direct">Partially selected</MpCheckbox>
                <MpRadioGroup defaultValue="selected" {...flags} editMode="direct" aria-label="Radio group state">
                  <MpRadio editMode="direct" value="empty">Unselected</MpRadio>
                  <MpRadio editMode="direct" value="selected">Selected</MpRadio>
                </MpRadioGroup>
                <MpRadioGroup defaultValue="selected" {...flags} variant="enclosed" editMode="direct" aria-label="Radio button group state">
                  <MpRadio editMode="direct" value="empty">Unselected</MpRadio>
                  <MpRadio editMode="direct" value="selected">Selected</MpRadio>
                </MpRadioGroup>
              </MpSpace>

              <h4>Switch: Four variants, switches and loading</h4>
              <MpSpace wrap size={20}>
                {switchVariants.map(v => (
                  <div key={v}>
                    <p>{v}</p>
                    <MpSpace direction="column">
                      <MpSwitch
                        value={switches[v]}
                        {...flags}
                        variant={v}
                        checkedText="On"
                        uncheckedText="Off"
                        aria-label={`Switch state ${v}`}
                        onChange={next => setSwitches(prev => ({ ...prev, [v]: next === true }))}
                      />
                      <MpSwitch defaultValue={false} {...flags} variant={v} checkedText="On" uncheckedText="Off" aria-label={`Off state ${v}`} />
                      <MpSwitch defaultValue={true} variant={v} loading aria-label={`Loading switch ${v}`} />
                    </MpSpace>
                  </div>
                ))}
              </MpSpace>

              <h4>Upload: Text, images and cards in completed, active and failed states</h4>
              <MpButton
                onClick={() =>
                  setUploads({
                    text: createFiles(),
                    picture: createFiles(),
                    "picture-card": createFiles(),
                  })
                }
              >
                Reset upload demo
              </MpButton>
              {listTypes.map(kind => (
                <section key={kind} style={{ marginTop: 12 }}>
                  <h5>{kind}</h5>
                  <MpUpload
                    value={uploads[kind]}
                    listType={kind}
                    disabled={flags.disabled}
                    readOnly={flags.readOnly}
                    autoUpload={false}
                    reupload
                    draggable={kind === "text"}
                    onValueChange={next => setUploads(prev => ({ ...prev, [kind]: next ?? [] }))}
                  />
                </section>
              ))}
            </section>
          </MpCollapseItem>
        </MpCollapse>
      </MpThemeProvider>
    </section>
  );
}
