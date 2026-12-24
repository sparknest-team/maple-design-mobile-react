import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";
import type { UploadFileItem, UploadListType } from "@maple-design/ui-react/upload";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["outline", "filled", "standard"] as const;
const switchVariants = ["default", "outline", "tonal", "line"] as const;
const listTypes: readonly UploadListType[] = ["text", "picture", "picture-card"];

const options = [
  { value: "beijing", label: "北京" },
  { value: "shanghai", label: "上海" },
];
const cascaderOptions = [{ value: "china", label: "中国", children: options }];
const selectedOptions = [
  ...options,
  {
    value: "long",
    label: "用于溢出对照的超长已选选项文案——预览完整文本时保持当前选中值不变。",
  },
];
const selectedCascaderOptions = [{ value: "china", label: "中国", children: selectedOptions }];

const formCities = [
  { value: "shanghai", label: "上海" },
  { value: "beijing", label: "北京" },
  { value: "disabled", label: "不可选城市", disabled: true },
];
const regions = [{ value: "china", label: "中国", children: formCities }];

const sampleImage =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120"><rect width="160" height="120" fill="#5865a8"/><circle cx="80" cy="60" r="32" fill="#dce4ff"/></svg>',
  );

function createFiles(): UploadFileItem[] {
  return [
    { uid: "image", name: "已完成图片.svg", type: "image/svg+xml", url: sampleImage, size: 4096, status: "success", percent: 100 },
    { uid: "video", name: "体验视频.mp4", type: "video/mp4", duration: 125, size: 8192, status: "success", percent: 100 },
    { uid: "pending", name: "上传中.txt", size: 1024, status: "uploading", percent: 42 },
    { uid: "error", name: "上传失败.txt", size: 2048, status: "error", percent: 0 },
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
    <section aria-label="更多主题对照">
      <MpSpace wrap align="center" size={12} style={{ marginBottom: 12 }}>
        <MpRadioGroup
          aria-label="预设品牌"
          variant="enclosed"
          size="sm"
          value={family}
          options={[
            { label: "默认", value: "default" },
            { label: "Firefly", value: "firefly" },
          ]}
          onValueChange={next => setFamily(next === "default" ? "default" : "firefly")}
        />
        <MpCheckbox checked={dark} onValueChange={next => setDark(next === true)}>
          深色模式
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
          <MpCollapseItem title="字段变体、尺寸与状态" name="fields">
            <p>比较描边、填充、下划线与不同尺寸；切换禁用、只读和错误状态。</p>
            <section aria-label="表单控件尺寸对比" style={{ display: "grid", gap: 24 }}>
              <MpSpace wrap size={12}>
                <MpRadioGroup
                  value={size}
                  editMode="direct"
                  aria-label="对比尺寸"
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
                  aria-label="对比变体"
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
                <MpCheckbox checked={disabled} editMode="direct" onValueChange={next => setDisabled(next === true)}>禁用对照</MpCheckbox>
                <MpCheckbox checked={readonly} editMode="direct" onValueChange={next => setReadonly(next === true)}>只读对照</MpCheckbox>
                <MpCheckbox checked={error} editMode="direct" onValueChange={next => setError(next === true)}>错误对照</MpCheckbox>
              </MpSpace>
              <div style={gridStyle}>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>Input</p>
                  <MpInput disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder="Input" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>Textarea</p>
                  <MpTextarea defaultValue="多行文本内容" disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder="Textarea" rows={2} />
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
                  <MpDateRange disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder={["开始", "结束"]} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={labelStyle}>TimeRange</p>
                  <MpTimeRange disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} placeholder={["开始", "结束"]} />
                </div>
              </div>

              <section aria-label="已选控件尺寸对比" style={{ display: "grid", gap: 16 }}>
                <MpSpace wrap align="center" size={12}>
                  <span>有值、可清空与多选不换行</span>
                  <MpButton size="sm" variant="outline" onClick={() => setRevision(n => n + 1)}>
                    恢复选中值
                  </MpButton>
                </MpSpace>
                <div key={revision} style={gridStyle}>
                  <div style={{ minWidth: 0 }}>
                    <p style={labelStyle}>Input · clearable</p>
                    <MpInput defaultValue="北京" disabled={disabled} readOnly={readonly} status={error ? "danger" : undefined} editMode="direct" size={size} variant={variant} clearable />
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

          <MpCollapseItem title="选择、开关与上传" name="selection">
            <p>按需检查选择高亮、加载态和附件列表；上传仅在本地模拟。</p>
            <section aria-label="选择与上传状态对照">
              <MpSpace direction="column" block size={12}>
                <MpRadioGroup
                  value={formVariant}
                  editMode="direct"
                  aria-label="状态对照字段变体"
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
                  aria-label="状态对照编辑方式"
                  onValueChange={next => setEditMode(next === "popup" ? "popup" : "direct")}
                >
                  <MpRadio editMode="direct" value="direct">direct 直接编辑</MpRadio>
                  <MpRadio editMode="direct" value="popup">popup 弹层编辑</MpRadio>
                </MpRadioGroup>
                <MpRadioGroup
                  value={state}
                  editMode="direct"
                  aria-label="状态对照交互状态"
                  onValueChange={next => {
                    if (next === "normal" || next === "disabled" || next === "readonly" || next === "error") setState(next);
                  }}
                >
                  <MpRadio editMode="direct" value="normal">正常</MpRadio>
                  <MpRadio editMode="direct" value="disabled">禁用</MpRadio>
                  <MpRadio editMode="direct" value="readonly">只读</MpRadio>
                  <MpRadio editMode="direct" value="error">错误</MpRadio>
                </MpRadioGroup>
              </MpSpace>

              <h4>Select / Cascader：单选、多选、搜索与禁用选项</h4>
              <MpSpace direction="column" block size={12}>
                <MpSelect defaultValue="shanghai" {...flags} variant={formVariant} editMode={editMode} options={formCities} filterable clearable placeholder="单选城市" aria-label="状态单选城市" />
                <MpSelect defaultValue={["shanghai", "beijing"]} {...flags} variant={formVariant} editMode={editMode} options={formCities} multiple filterable clearable placeholder="多选城市" aria-label="状态多选城市" />
                <MpCascader defaultValue="shanghai" {...flags} variant={formVariant} editMode={editMode} options={regions} filterable clearable placeholder="单选地区" aria-label="状态单选地区" />
                <MpCascader defaultValue={["shanghai", "beijing"]} {...flags} variant={formVariant} editMode={editMode} options={regions} multiple filterable clearable placeholder="多选地区" aria-label="状态多选地区" />
              </MpSpace>

              <h4>日期时间：日期、日期时间、时间与范围</h4>
              <MpSpace direction="column" block size={12}>
                <MpDate defaultValue="2026-10-26" {...flags} variant={formVariant} editMode={editMode} clearable placeholder="日期" aria-label="状态日期" />
                <MpDate defaultValue="2026-10-26 14:30:00" {...flags} variant={formVariant} editMode={editMode} showTime clearable placeholder="日期时间" aria-label="状态日期时间" />
                <MpTime defaultValue="14:30:00" {...flags} variant={formVariant} editMode={editMode} clearable placeholder="时间" aria-label="状态时间" />
                <MpDateRange defaultValue={["2026-10-26", "2026-11-03"]} {...flags} variant={formVariant} editMode={editMode} clearable aria-label="状态日期范围" />
                <MpTimeRange defaultValue={["09:00:00", "18:00:00"]} {...flags} variant={formVariant} editMode={editMode} clearable aria-label="状态时间范围" />
              </MpSpace>

              <h4>Checkbox 与 Radio</h4>
              <MpSpace direction="column" block size={12}>
                <MpCheckboxGroup defaultValue={["selected"]} {...flags} editMode="direct" aria-label="状态复选组">
                  <MpCheckbox editMode="direct" value="empty">未选</MpCheckbox>
                  <MpCheckbox editMode="direct" value="selected">已选</MpCheckbox>
                </MpCheckboxGroup>
                <MpCheckbox {...flags} indeterminate editMode="direct">半选</MpCheckbox>
                <MpRadioGroup defaultValue="selected" {...flags} editMode="direct" aria-label="状态单选组">
                  <MpRadio editMode="direct" value="empty">未选</MpRadio>
                  <MpRadio editMode="direct" value="selected">已选</MpRadio>
                </MpRadioGroup>
                <MpRadioGroup defaultValue="selected" {...flags} variant="enclosed" editMode="direct" aria-label="状态按钮单选组">
                  <MpRadio editMode="direct" value="empty">未选</MpRadio>
                  <MpRadio editMode="direct" value="selected">已选</MpRadio>
                </MpRadioGroup>
              </MpSpace>

              <h4>Switch：四种变体、开关与加载</h4>
              <MpSpace wrap size={20}>
                {switchVariants.map(v => (
                  <div key={v}>
                    <p>{v}</p>
                    <MpSpace direction="column">
                      <MpSwitch
                        value={switches[v]}
                        {...flags}
                        variant={v}
                        checkedText="开"
                        uncheckedText="关"
                        aria-label={`状态开关 ${v}`}
                        onChange={next => setSwitches(prev => ({ ...prev, [v]: next === true }))}
                      />
                      <MpSwitch defaultValue={false} {...flags} variant={v} checkedText="开" uncheckedText="关" aria-label={`状态关闭 ${v}`} />
                      <MpSwitch defaultValue={true} variant={v} loading aria-label={`加载开关 ${v}`} />
                    </MpSpace>
                  </div>
                ))}
              </MpSpace>

              <h4>上传：文字、图片、卡片，完成、进行中与失败</h4>
              <MpButton
                onClick={() =>
                  setUploads({
                    text: createFiles(),
                    picture: createFiles(),
                    "picture-card": createFiles(),
                  })
                }
              >
                重置上传示例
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
