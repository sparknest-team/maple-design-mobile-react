import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";
import type { InputVariant } from "@maple-design/ui-react/input";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import type { PopupBeforeClose } from "@maple-design/ui-react/popup";
import { type SafeAreaInsets } from "@maple-design/ui-react/safe-area";
import { zhCN } from "@maple-design/ui-react/locale";

type Insets = Required<SafeAreaInsets>;

const duoViewports = {
  "duo-outer-portrait": {
    label: "Duo 外屏竖屏",
    width: 382,
    smallHeight: 580,
    largeHeight: 618,
    insets: { top: 0, right: 72, bottom: 34, left: 12 },
  },
  "duo-outer-landscape": {
    label: "Duo 外屏横屏",
    width: 594,
    smallHeight: 368,
    largeHeight: 406,
    insets: { top: 0, right: 12, bottom: 21, left: 72 },
  },
  "duo-inner-portrait": {
    label: "Duo 内屏竖屏",
    width: 669,
    smallHeight: 867,
    largeHeight: 902,
    insets: { top: 0, right: 72, bottom: 20, left: 12 },
  },
  "duo-inner-landscape": {
    label: "Duo 内屏横屏",
    width: 951,
    smallHeight: 585,
    largeHeight: 620,
    insets: { top: 0, right: 72, bottom: 20, left: 12 },
  },
  "duo-split-left": {
    label: "Duo 分屏左窗",
    width: 385,
    smallHeight: 571,
    largeHeight: 609,
    insets: { top: 0, right: 72, bottom: 20, left: 0 },
  },
  "duo-split-right": {
    label: "Duo 分屏右窗",
    width: 385,
    smallHeight: 571,
    largeHeight: 609,
    insets: { top: 0, right: 0, bottom: 20, left: 72 },
  },
} as const;

type DuoKey = keyof typeof duoViewports;

const stripe = "repeating-linear-gradient(135deg, var(--mp-sys-color-surface-muted) 0 6px, var(--mp-sys-color-border-subtle) 6px 12px)";

const cities = [
  { label: "上海", value: "shanghai" },
  { label: "北京", value: "beijing" },
  { label: "广州（暂未开放）", value: "guangzhou", disabled: true },
];

const locations = [
  {
    label: "华东",
    value: "east",
    children: [
      { label: "上海", value: "shanghai" },
      { label: "杭州", value: "hangzhou" },
    ],
  },
];

const defaults = {
  name: "",
  phone: "13800000000",
  city: "shanghai",
  location: ["east", "shanghai"],
  date: "2026-11-01",
  range: ["2026-11-01", "2026-11-03"],
  time: "10:30:00",
  passengers: 2,
  service: "test-drive",
  features: ["charging"],
  notice: true,
  note: "",
};

interface MeasuredState {
  top: number;
  right: number;
  left: number;
  footer: number;
  nested: number;
  panelBase: number;
  panel: [number, number, number] | null;
}

export default function SafeAreaApplication() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <ApplicationPreview />
    </MpLocaleProvider>
  );
}

function ApplicationPreview() {
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [viewportPreset, setViewportPreset] = useState<string>("portrait");
  const [viewportHeightMode, setViewportHeightMode] = useState<"small" | "large">("small");
  const [insets, setInsets] = useState<Insets>({ top: 24, right: 0, bottom: 34, left: 0 });
  const [nativeSize, setNativeSize] = useState(false);
  const [availableWidth, setAvailableWidth] = useState(390);
  const [previewRoot, setPreviewRoot] = useState<HTMLDivElement | null>(null);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [readPretty, setReadPretty] = useState(false);
  const [fieldVariant, setFieldVariant] = useState<InputVariant>("outline");
  const [fieldSize, setFieldSize] = useState<"xs" | "sm" | "md" | "lg" | "xl">("md");
  const [editMode, setEditMode] = useState<"direct" | "popup">("direct");
  const [guardMode, setGuardMode] = useState<"allow" | "reject">("allow");
  const [guardedOpen, setGuardedOpen] = useState(false);
  const [guardMessage, setGuardMessage] = useState("");
  const [model, setModel] = useState<Record<string, unknown>>(defaults);
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const [result, setResult] = useState("");
  const [measurements, setMeasurements] = useState<MeasuredState | null>(null);

  const previewScroll = useRef<HTMLDivElement>(null);
  const form = useRef<FormInstance>(null);
  const shell = useRef<HTMLElement>(null);
  const footer = useRef<HTMLElement>(null);
  const nested = useRef<HTMLElement>(null);

  const duoViewport = viewportPreset in duoViewports ? duoViewports[viewportPreset as DuoKey] : undefined;
  const viewportWidth = duoViewport?.width ?? (orientation === "landscape" ? 844 : 390);
  const viewportHeight = duoViewport
    ? viewportHeightMode === "large"
      ? duoViewport.largeHeight
      : duoViewport.smallHeight
    : orientation === "landscape"
    ? 390
    : 720;
  const previewScale = nativeSize ? 1 : Math.min(1, availableWidth / viewportWidth);

  const effectiveInsets: Insets = {
    top: Math.max(0, Math.min(120, Number(insets.top) || 0)),
    right: Math.max(0, Math.min(120, Number(insets.right) || 0)),
    bottom: Math.max(0, Math.min(120, Number(insets.bottom) || 0)),
    left: Math.max(0, Math.min(120, Number(insets.left) || 0)),
  };

  function applyPreset(value: string) {
    if (value === "duo-right" || value === "duo-left") {
      const nextKey: DuoKey = duoViewport ? (viewportPreset as DuoKey) : "duo-outer-portrait";
      const selected = duoViewports[nextKey];
      setViewportPreset(nextKey);
      setOrientation(selected.width > selected.smallHeight ? "landscape" : "portrait");
      setInsets({
        ...selected.insets,
        ...(value === "duo-right" ? { left: 12, right: 72 } : { left: 72, right: 12 }),
      });
      return;
    }
    if (value in duoViewports) {
      const selected = duoViewports[value as DuoKey];
      setViewportPreset(value);
      setOrientation(selected.width > selected.smallHeight ? "landscape" : "portrait");
      setInsets({ ...selected.insets });
      return;
    }
    if (value === "zero") {
      setInsets({ top: 0, right: 0, bottom: 0, left: 0 });
      return;
    }
    setViewportPreset(value);
    setOrientation(value === "landscape" ? "landscape" : "portrait");
    setInsets(
      value === "landscape"
        ? { top: 0, right: 44, bottom: 21, left: 44 }
        : { top: 24, right: 0, bottom: 34, left: 0 },
    );
  }

  useEffect(() => {
    const scrollEl = previewScroll.current;
    const view = scrollEl?.ownerDocument.defaultView;
    if (!scrollEl || !view) return;
    const updateWidth = () => setAvailableWidth(Math.max(1, scrollEl.clientWidth - 4));
    const observer = typeof view.ResizeObserver === "function" ? new view.ResizeObserver(updateWidth) : undefined;
    observer?.observe(scrollEl);
    view.addEventListener("resize", updateWidth);
    updateWidth();
    return () => {
      observer?.disconnect();
      view.removeEventListener("resize", updateWidth);
    };
  }, []);

  useEffect(() => {
    const view = previewRoot?.ownerDocument.defaultView;
    if (!previewRoot || !view) return;
    const read = () => {
      if (!shell.current || !footer.current || !nested.current) return;
      const shellStyle = view.getComputedStyle(shell.current);
      const footerStyle = view.getComputedStyle(footer.current);
      const nestedStyle = view.getComputedStyle(nested.current);
      const panel = Array.from(previewRoot.querySelectorAll<HTMLElement>(".mp-field-presentation__panel"))
        .find(el => el.getBoundingClientRect().height > 0);
      const panelStyle = panel ? view.getComputedStyle(panel) : null;
      const panelBase = panelStyle ? parseFloat(panelStyle.getPropertyValue("--mp-field-presentation-padding")) || 8 : 8;
      setMeasurements({
        top: parseFloat(shellStyle.paddingTop) || 0,
        right: parseFloat(shellStyle.paddingRight) || 0,
        left: parseFloat(shellStyle.paddingLeft) || 0,
        footer: parseFloat(footerStyle.paddingBottom) || 0,
        nested: parseFloat(nestedStyle.paddingBottom) || 0,
        panelBase,
        panel: panelStyle
          ? [
              parseFloat(panelStyle.paddingLeft) || 0,
              parseFloat(panelStyle.paddingRight) || 0,
              parseFloat(panelStyle.paddingBottom) || 0,
            ]
          : null,
      });
    };
    const observer = new view.MutationObserver(read);
    observer.observe(previewRoot, { attributes: true, childList: true, subtree: true });
    read();
    return () => observer.disconnect();
  }, [previewRoot, insets.top, insets.right, insets.bottom, insets.left, viewportWidth, viewportHeight, previewScale]);

  const noDuplicate = Boolean(
    measurements &&
      measurements.footer === effectiveInsets.bottom &&
      measurements.nested === 0 &&
      measurements.top === effectiveInsets.top &&
      measurements.left === effectiveInsets.left &&
      measurements.right === effectiveInsets.right,
  );

  const beforeClose: PopupBeforeClose = async ({ reason }, _done, { signal }) => {
    setGuardMessage(`正在检查：${reason}`);
    await new Promise<void>(resolve => {
      const finish = () => {
        clearTimeout(timer);
        signal.removeEventListener("abort", finish);
        resolve();
      };
      const timer = setTimeout(finish, 400);
      signal.addEventListener("abort", finish, { once: true });
    });
    if (signal.aborted) return false;
    setGuardMessage(`${reason}：${guardMode === "allow" ? "允许关闭" : "保留弹层和草稿"}`);
    return guardMode === "allow";
  };

  const update = (field: string, value: unknown) => setModel(current => ({ ...current, [field]: value }));

  return (
    <section aria-label="完整预约表单" style={{ minWidth: 0 }}>
      <h3>App 页面与固定提交栏</h3>
      <p>先选择设备方向并调整安全区，再打开表单字段观察弹层。斜纹区域表示需要避让的边缘。</p>

      <section
        aria-label="App 安全区模拟"
        style={{
          padding: 16,
          marginBlock: 16,
          border: "1px solid var(--mp-sys-color-border-default)",
          borderRadius: "var(--mp-sys-radius-md)",
        }}
      >
        <MpSpace direction="column" size={12} align="stretch">
          <p style={{ margin: 0 }}>
            输入 CSS px。斜纹表示安全区；提交栏固定在预览底部。默认缩放以显示完整视口；原尺寸模式可横向滚动。
          </p>
          <MpSpace wrap>
            <MpButton onClick={() => applyPreset("portrait")}>竖屏刘海</MpButton>
            <MpButton onClick={() => applyPreset("landscape")}>横屏刘海</MpButton>
            <MpButton onClick={() => applyPreset("duo-right")}>Duo 右侧避让（模拟）</MpButton>
            <MpButton onClick={() => applyPreset("duo-left")}>Duo 左侧避让（模拟）</MpButton>
            <MpButton onClick={() => applyPreset("zero")}>四边归零</MpButton>
          </MpSpace>
          <MpSpace wrap aria-label="Duo 视口预设">
            {(Object.keys(duoViewports) as DuoKey[]).map(key => (
              <MpButton
                key={key}
                aria-pressed={viewportPreset === key}
                onClick={() => applyPreset(key)}
              >
                {duoViewports[key].label}
              </MpButton>
            ))}
          </MpSpace>
          {duoViewport && (
            <MpRadioGroup
              value={viewportHeightMode}
              aria-label="Safari 工具栏状态"
              variant="enclosed"
              size="sm"
              options={[
                { label: "工具栏展开（小视口）", value: "small" },
                { label: "工具栏收起（大视口）", value: "large" },
              ]}
              onValueChange={value => setViewportHeightMode(value === "large" ? "large" : "small")}
            />
          )}
          <p style={{ margin: 0 }}>
            切换 Duo 预设会同时更新视口和四边模拟值。尺寸参考 Safari 27.1 的 CSS 视口，安全区是独立的压力测试值，不代表对应姿态的实测值。
          </p>
          <MpCheckbox checked={nativeSize} onValueChange={next => setNativeSize(next === true)}>
            原尺寸查看（可横向滚动）
          </MpCheckbox>
          <p style={{ margin: 0 }}>
            {duoViewport?.label ?? (orientation === "landscape" ? "普通横屏" : "普通竖屏")} · {viewportWidth} × {viewportHeight} CSS px · 显示 {Math.round(previewScale * 100)}%
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
            {(["top", "right", "bottom", "left"] as const).map(side => {
              const label = { top: "顶部", right: "右侧", bottom: "底部", left: "左侧" }[side];
              return (
                <div key={side} style={{ minWidth: 0 }}>
                  <span>{label} inset（px）</span>
                  <MpInputNumber
                    editMode="direct"
                    aria-label={`${label} inset`}
                    min={0}
                    max={120}
                    value={insets[side]}
                    onValueChange={next =>
                      setInsets(current => ({ ...current, [side]: Math.max(0, Math.min(120, Number(next) || 0)) }))
                    }
                  />
                </div>
              );
            })}
          </div>
          {measurements && (
            <p role="status" aria-label="安全区测量结果" style={{ margin: 0 }}>
              页面避让：上 {measurements.top} / 右 {measurements.right} / 左 {measurements.left}px；提交栏底部 {measurements.footer}px，嵌套安全区 {measurements.nested}px。{" "}
              <strong>{noDuplicate ? "检查通过：未重复留白" : "正在核对留白"}</strong>
              <br />
              编辑弹层：
              {measurements.panel
                ? `左 ${measurements.panel[0]} / 右 ${measurements.panel[1]} / 下 ${measurements.panel[2]}px（含面板原有 ${measurements.panelBase}px 留白）`
                : "打开字段后查看实际留白"}
            </p>
          )}
          <p style={{ margin: 0 }}>弹层挂载到本模拟视口，单独消费 inset；模拟数值不会写入文档全局或其他示例。</p>
        </MpSpace>
      </section>

      <div style={{ marginBlock: 16 }}>
        <MpCollapse>
          <MpCollapseItem title="更多表单选项（状态、日期、上传与关闭行为）" name="details">
            <MpSpace direction="column" size={12} align="stretch">
              <MpSpace wrap>
                <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>禁用表单</MpCheckbox>
                <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>只读表单</MpCheckbox>
                <MpCheckbox checked={readPretty} onValueChange={next => setReadPretty(next === true)}>纯阅读</MpCheckbox>
              </MpSpace>
              <MpForm layout="vertical" size="sm">
                <MpFormItem label="表单字段变体">
                  <MpRadioGroup
                    aria-label="表单字段变体"
                    variant="enclosed"
                    size="sm"
                    value={fieldVariant}
                    options={[
                      { label: "outline 描边", value: "outline" },
                      { label: "filled 填充", value: "filled" },
                      { label: "standard 下划线", value: "standard" },
                    ]}
                    onValueChange={next => next && setFieldVariant(next as InputVariant)}
                  />
                </MpFormItem>
                <MpFormItem label="表单控件尺寸">
                  <MpRadioGroup
                    aria-label="表单控件尺寸"
                    variant="enclosed"
                    size="sm"
                    value={fieldSize}
                    options={(["xs", "sm", "md", "lg", "xl"] as const).map(value => ({ label: value, value }))}
                    onValueChange={next => next && setFieldSize(next as typeof fieldSize)}
                  />
                </MpFormItem>
                <MpFormItem label="字段编辑方式">
                  <MpRadioGroup
                    aria-label="字段编辑方式"
                    variant="enclosed"
                    size="sm"
                    value={editMode}
                    options={[
                      { label: "直接编辑", value: "direct" },
                      { label: "弹层确认后保存", value: "popup" },
                    ]}
                    onValueChange={next => setEditMode(next === "popup" ? "popup" : "direct")}
                  />
                </MpFormItem>
                <MpFormItem label="关闭检查结果">
                  <MpRadioGroup
                    aria-label="关闭检查结果"
                    variant="enclosed"
                    size="sm"
                    value={guardMode}
                    options={[
                      { label: "延迟后允许", value: "allow" },
                      { label: "延迟后拒绝", value: "reject" },
                    ]}
                    onValueChange={next => setGuardMode(next === "reject" ? "reject" : "allow")}
                  />
                </MpFormItem>
              </MpForm>
              <MpSpace wrap>
                <MpButton onClick={() => setGuardedOpen(true)}>打开异步关闭验证弹层</MpButton>
                <MpButton onClick={() => setGuardedOpen(false)}>外部关闭验证弹层</MpButton>
              </MpSpace>
              {guardMessage && <p role="status" style={{ margin: 0 }}>{guardMessage}</p>}
            </MpSpace>
          </MpCollapseItem>
        </MpCollapse>
      </div>

      <div ref={previewScroll} style={{ maxWidth: "100%", overflowX: "auto", padding: 2 }}>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            width: `${viewportWidth * previewScale}px`,
            height: `${viewportHeight * previewScale}px`,
          }}
        >
          <div
            ref={setPreviewRoot}
            data-orientation={orientation}
            data-viewport-preset={viewportPreset}
            aria-label="模拟 App 视口"
            style={{
              position: "absolute",
              inset: "0 auto auto 0",
              transformOrigin: "top left",
              isolation: "isolate",
              overflow: "hidden",
              boxSizing: "border-box",
              border: "1px solid var(--mp-sys-color-border-strong)",
              color: "var(--mp-sys-color-content-primary)",
              background: stripe,
              width: `${viewportWidth}px`,
              height: `${viewportHeight}px`,
              transform: `scale(${previewScale})`,
              "--mp-safe-area-top": `${effectiveInsets.top}px`,
              "--mp-safe-area-right": `${effectiveInsets.right}px`,
              "--mp-safe-area-bottom": `${effectiveInsets.bottom}px`,
              "--mp-safe-area-left": `${effectiveInsets.left}px`,
              "--mp-field-presentation-viewport-max-height": `${viewportHeight - effectiveInsets.top}px`,
            } as CSSProperties}
          >
            <MpSafeArea
              ref={shell}
              edges={["top", "right", "left"]}
              style={{ height: "100%", display: "flex", flexDirection: "column" }}
            >
              <MpForm
                ref={form}
                model={model}
                onModelChange={setModel}
                size={fieldSize}
                disabled={disabled}
                readOnly={readOnly}
                readPretty={readPretty}
                editMode={editMode}
                layout="vertical"
                onSubmitSuccess={() => setResult("预约信息校验通过（本地演示）")}
                onSubmitFailed={() => setResult("请检查必填信息")}
                style={{
                  minHeight: 0,
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  background: "var(--mp-sys-color-surface-page)",
                }}
              >
                <div style={{ minHeight: 0, flex: 1, overflow: "auto", overscrollBehavior: "contain", padding: 16 }}>
                  <MpFormItem
                    field="name"
                    label="联系人"
                    required
                    rules={value => Boolean(String(value ?? "").trim()) || "请填写联系人姓名"}
                  >
                    <MpInput
                      value={String(model.name ?? "")}
                      onValueChange={value => update("name", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      aria-label="联系人"
                      placeholder="请输入姓名"
                      clearable
                    />
                  </MpFormItem>
                  <MpFormItem field="phone" label="手机号码" help="仅用于本次预约联系">
                    <MpInput
                      value={String(model.phone ?? "")}
                      onValueChange={value => update("phone", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      aria-label="手机号码"
                      type="tel"
                    />
                  </MpFormItem>
                  <MpFormItem field="city" label="预约城市">
                    <MpSelect
                      value={String(model.city ?? "")}
                      onValueChange={value => update("city", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      options={cities}
                      needConfirm={editMode === "popup"}
                      aria-label="预约城市"
                    />
                  </MpFormItem>
                  <MpFormItem field="location" label="体验中心">
                    <MpCascader
                      value={(model.location ?? []) as string[]}
                      onValueChange={value => update("location", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      options={locations}
                      needConfirm={editMode === "popup"}
                      pathMode
                      aria-label="体验中心"
                    />
                  </MpFormItem>
                  <MpFormItem field="date" label="预约日期">
                    <MpDate
                      value={String(model.date ?? "")}
                      onValueChange={value => update("date", value)}
                      popupContainer={previewRoot ?? false}
                      variant={fieldVariant}
                      aria-label="预约日期"
                    />
                  </MpFormItem>
                  <MpFormItem field="range" label="行程起止">
                    <MpDateRange
                      value={(model.range ?? []) as string[]}
                      onValueChange={value => update("range", value)}
                      popupContainer={previewRoot ?? false}
                      variant={fieldVariant}
                      aria-label="行程起止"
                    />
                  </MpFormItem>
                  <MpFormItem field="time" label="预约时间" help="09:00–18:00，每 15 分钟一档">
                    <MpTime
                      value={String(model.time ?? "")}
                      onValueChange={value => update("time", value)}
                      popupContainer={previewRoot ?? false}
                      variant={fieldVariant}
                      min="09:00:00"
                      max="18:00:00"
                      step={{ minute: 15, second: 60 }}
                      aria-label="预约时间"
                    />
                  </MpFormItem>
                  <MpFormItem field="passengers" label="同行人数">
                    <MpInputNumber
                      value={Number(model.passengers ?? 2)}
                      onValueChange={value => update("passengers", Number(value) || 1)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      min={1}
                      max={6}
                      aria-label="同行人数"
                    />
                  </MpFormItem>
                  <MpFormItem field="service" label="体验项目">
                    <MpRadioGroup
                      value={String(model.service ?? "test-drive")}
                      onValueChange={value => update("service", value)}
                      popupContainer={previewRoot ?? false}
                    >
                      <MpRadio value="test-drive">试驾体验</MpRadio>
                      <MpRadio value="showroom">静态看车</MpRadio>
                    </MpRadioGroup>
                  </MpFormItem>
                  <MpFormItem field="features" label="感兴趣的服务">
                    <MpCheckboxGroup
                      value={(model.features ?? []) as string[]}
                      onValueChange={value => update("features", value)}
                      popupContainer={previewRoot ?? false}
                    >
                      <MpCheckbox value="charging">补能服务</MpCheckbox>
                      <MpCheckbox value="finance">金融方案</MpCheckbox>
                    </MpCheckboxGroup>
                  </MpFormItem>
                  <MpFormItem field="notice" label="接收预约提醒">
                    <MpSwitch
                      value={Boolean(model.notice)}
                      onValueChange={value => update("notice", Boolean(value))}
                      popupContainer={previewRoot ?? false}
                      aria-label="接收预约提醒"
                    />
                  </MpFormItem>
                  <MpFormItem field="note" label="其他需求">
                    <MpTextarea
                      value={String(model.note ?? "")}
                      onValueChange={value => update("note", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      aria-label="其他需求"
                      placeholder="如儿童座椅、无障碍需求"
                      maxLength={200}
                      showWordLimit
                    />
                  </MpFormItem>
                  <MpFormItem label="补充附件" help="本地模拟上传，不发送网络请求；最多 3 个。">
                    <MpUpload
                      value={files}
                      onChange={setFiles}
                      autoUpload={false}
                      maxFiles={3}
                      popupContainer={previewRoot ?? false}
                    />
                  </MpFormItem>
                  <p role="status" aria-live="polite">{result}</p>
                  <MpCollapse>
                    <MpCollapseItem title="当前表单数据" name="details">
                      <pre aria-label="表单数据" style={{ overflowX: "auto", margin: 0 }}>
                        {JSON.stringify(model, null, 2)}
                      </pre>
                    </MpCollapseItem>
                  </MpCollapse>
                </div>
                <MpSafeArea
                  ref={footer}
                  edges={["bottom"]}
                  style={{
                    background: stripe,
                    flexShrink: 0,
                    borderTop: "1px solid var(--mp-sys-color-border-default)",
                  }}
                >
                  <MpSafeArea ref={nested} edges={["bottom"]} style={{ background: "var(--mp-sys-color-surface-default)" }}>
                    <div style={{ padding: 12 }}>
                      <MpSpace direction="column" size={12} align="stretch">
                        <MpButton
                          status="primary"
                          variant="default"
                          block
                          htmlType="submit"
                          disabled={disabled || readOnly || readPretty}
                        >
                          提交预约
                        </MpButton>
                        <MpButton
                          block
                          onClick={() => {
                            form.current?.resetFields();
                            setModel(defaults);
                            setFiles([]);
                            setResult("");
                          }}
                        >
                          重置表单
                        </MpButton>
                      </MpSpace>
                    </div>
                  </MpSafeArea>
                </MpSafeArea>
              </MpForm>
            </MpSafeArea>
            {previewRoot && (
              <MpPopup
                open={guardedOpen}
                onOpenChange={setGuardedOpen}
                placement="bottom"
                beforeClose={beforeClose}
                popupContainer={previewRoot}
                lockScroll={false}
                swipeToClose
                safeAreaInsetBottom
                safeAreaInsetLeft
                safeAreaInsetRight
                aria-label="异步关闭验证"
              >
                {({ close, pending }) => (
                  <div style={{ padding: 16, background: "var(--mp-sys-color-surface-overlay)" }}>
                    <header data-popup-swipe-handle style={{ paddingBlock: 8, fontWeight: 600 }}>
                      拖动这里关闭 · 异步拦截
                    </header>
                    <MpSpace direction="column" size={8} align="stretch">
                      <MpInput editMode="direct" defaultValue="关闭被拒绝时保留的草稿" aria-label="关闭验证草稿" />
                      <MpButton disabled={pending} onClick={() => void close()}>
                        {pending ? "检查中…" : "关闭弹层"}
                      </MpButton>
                    </MpSpace>
                  </div>
                )}
              </MpPopup>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
