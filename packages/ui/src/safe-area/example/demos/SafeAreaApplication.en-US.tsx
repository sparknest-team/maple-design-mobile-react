import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";
import type { InputVariant } from "@maple-design/ui-react/input";
import type { UploadFileItem } from "@maple-design/ui-react/upload";
import type { PopupBeforeClose } from "@maple-design/ui-react/popup";
import { type SafeAreaInsets } from "@maple-design/ui-react/safe-area";
import { enUS } from "@maple-design/ui-react/locale";

type Insets = Required<SafeAreaInsets>;

const duoViewports = {
  "duo-outer-portrait": {
    label: "Duo outer portrait",
    width: 382,
    smallHeight: 580,
    largeHeight: 618,
    insets: { top: 0, right: 72, bottom: 34, left: 12 },
  },
  "duo-outer-landscape": {
    label: "Duo outer landscape",
    width: 594,
    smallHeight: 368,
    largeHeight: 406,
    insets: { top: 0, right: 12, bottom: 21, left: 72 },
  },
  "duo-inner-portrait": {
    label: "Duo inner portrait",
    width: 669,
    smallHeight: 867,
    largeHeight: 902,
    insets: { top: 0, right: 72, bottom: 20, left: 12 },
  },
  "duo-inner-landscape": {
    label: "Duo inner landscape",
    width: 951,
    smallHeight: 585,
    largeHeight: 620,
    insets: { top: 0, right: 72, bottom: 20, left: 12 },
  },
  "duo-split-left": {
    label: "Duo left split window",
    width: 385,
    smallHeight: 571,
    largeHeight: 609,
    insets: { top: 0, right: 72, bottom: 20, left: 0 },
  },
  "duo-split-right": {
    label: "Duo right split window",
    width: 385,
    smallHeight: 571,
    largeHeight: 609,
    insets: { top: 0, right: 0, bottom: 20, left: 72 },
  },
} as const;

type DuoKey = keyof typeof duoViewports;

const stripe = "repeating-linear-gradient(135deg, var(--mp-sys-color-surface-muted) 0 6px, var(--mp-sys-color-border-subtle) 6px 12px)";

const cities = [
  { label: "Shanghai", value: "shanghai" },
  { label: "Beijing", value: "beijing" },
  { label: "Guangzhou (not available yet)", value: "guangzhou", disabled: true },
];

const locations = [
  {
    label: "East Region",
    value: "east",
    children: [
      { label: "Shanghai", value: "shanghai" },
      { label: "Hangzhou", value: "hangzhou" },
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
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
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
    setGuardMessage(`Checking: ${reason}`);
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
    setGuardMessage(`${reason}: ${guardMode === "allow" ? "Allow closing" : "Keep popup and draft"}`);
    return guardMode === "allow";
  };

  const update = (field: string, value: unknown) => setModel(current => ({ ...current, [field]: value }));

  return (
    <section aria-label="Complete booking form" style={{ minWidth: 0 }}>
      <h3>App page with fixed submit bar</h3>
      <p>Choose the orientation and safe area. Open a field to see how the popup avoids the striped edges.</p>

      <section
        aria-label="App safe area simulation"
        style={{
          padding: 16,
          marginBlock: 16,
          border: "1px solid var(--mp-sys-color-border-default)",
          borderRadius: "var(--mp-sys-radius-md)",
        }}
      >
        <MpSpace direction="column" size={12} align="stretch">
          <p style={{ margin: 0 }}>
            Input CSS px. Stripes mark the safe area. The submit bar stays at the preview bottom. The preview scales to fit by default; scroll horizontally at actual size.
          </p>
          <MpSpace wrap>
            <MpButton onClick={() => applyPreset("portrait")}>Portrait notch</MpButton>
            <MpButton onClick={() => applyPreset("landscape")}>Landscape notch</MpButton>
            <MpButton onClick={() => applyPreset("duo-right")}>Duo right inset (simulated)</MpButton>
            <MpButton onClick={() => applyPreset("duo-left")}>Duo left inset (simulated)</MpButton>
            <MpButton onClick={() => applyPreset("zero")}>Zero all insets</MpButton>
          </MpSpace>
          <MpSpace wrap aria-label="Duo viewport presets">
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
              aria-label="Safari toolbar state"
              variant="enclosed"
              size="sm"
              options={[
                { label: "Toolbar expanded (small viewport)", value: "small" },
                { label: "Toolbar collapsed (large viewport)", value: "large" },
              ]}
              onValueChange={value => setViewportHeightMode(value === "large" ? "large" : "small")}
            />
          )}
          <p style={{ margin: 0 }}>
            Switching a Duo preset updates the viewport and all four simulated insets together. Dimensions follow Safari 27.1 CSS viewports.
          </p>
          <MpCheckbox checked={nativeSize} onValueChange={next => setNativeSize(next === true)}>
            View actual size (scroll horizontally)
          </MpCheckbox>
          <p style={{ margin: 0 }}>
            {duoViewport?.label ?? (orientation === "landscape" ? "Landscape" : "Portrait")} · {viewportWidth} × {viewportHeight} CSS px · Scale {Math.round(previewScale * 100)}%
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
            {(["top", "right", "bottom", "left"] as const).map(side => {
              const label = { top: "Top", right: "Right", bottom: "Bottom", left: "Left" }[side];
              return (
                <div key={side} style={{ minWidth: 0 }}>
                  <span>{label} inset (px)</span>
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
            <p role="status" aria-label="Safe area measurements" style={{ margin: 0 }}>
              Page insets: top {measurements.top} / right {measurements.right} / left {measurements.left}px; submit bar bottom {measurements.footer}px, nested safe area {measurements.nested}px.{" "}
              <strong>{noDuplicate ? "Check passed: no duplicate spacing." : "Checking spacing"}</strong>
              <br />
              Edit popup:{" "}
              {measurements.panel
                ? `left ${measurements.panel[0]} / right ${measurements.panel[1]} / bottom ${measurements.panel[2]}px (includes ${measurements.panelBase}px base panel padding)`
                : "Open a field to inspect its spacing."}
            </p>
          )}
          <p style={{ margin: 0 }}>Popups mount inside this simulated viewport and consume insets locally.</p>
        </MpSpace>
      </section>

      <div style={{ marginBlock: 16 }}>
        <MpCollapse>
          <MpCollapseItem title="More form options (status, date, uploads and closing)" name="details">
            <MpSpace direction="column" size={12} align="stretch">
              <MpSpace wrap>
                <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disable form</MpCheckbox>
                <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>Read-only form</MpCheckbox>
                <MpCheckbox checked={readPretty} onValueChange={next => setReadPretty(next === true)}>Read pretty</MpCheckbox>
              </MpSpace>
              <MpForm layout="vertical" size="sm">
                <MpFormItem label="Form field variant">
                  <MpRadioGroup
                    aria-label="Form field variant"
                    variant="enclosed"
                    size="sm"
                    value={fieldVariant}
                    options={[
                      { label: "outline", value: "outline" },
                      { label: "filled", value: "filled" },
                      { label: "standard", value: "standard" },
                    ]}
                    onValueChange={next => next && setFieldVariant(next as InputVariant)}
                  />
                </MpFormItem>
                <MpFormItem label="Form control size">
                  <MpRadioGroup
                    aria-label="Form control size"
                    variant="enclosed"
                    size="sm"
                    value={fieldSize}
                    options={(["xs", "sm", "md", "lg", "xl"] as const).map(value => ({ label: value, value }))}
                    onValueChange={next => next && setFieldSize(next as typeof fieldSize)}
                  />
                </MpFormItem>
                <MpFormItem label="Field editing mode">
                  <MpRadioGroup
                    aria-label="Field editing mode"
                    variant="enclosed"
                    size="sm"
                    value={editMode}
                    options={[
                      { label: "Direct", value: "direct" },
                      { label: "Confirm in popup", value: "popup" },
                    ]}
                    onValueChange={next => setEditMode(next === "popup" ? "popup" : "direct")}
                  />
                </MpFormItem>
                <MpFormItem label="Close check result">
                  <MpRadioGroup
                    aria-label="Close check result"
                    variant="enclosed"
                    size="sm"
                    value={guardMode}
                    options={[
                      { label: "Allow after delay", value: "allow" },
                      { label: "Reject after delay", value: "reject" },
                    ]}
                    onValueChange={next => setGuardMode(next === "reject" ? "reject" : "allow")}
                  />
                </MpFormItem>
              </MpForm>
              <MpSpace wrap>
                <MpButton onClick={() => setGuardedOpen(true)}>Open async close validation popup</MpButton>
                <MpButton onClick={() => setGuardedOpen(false)}>Close validation popup externally</MpButton>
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
            aria-label="Simulated App viewport"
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
                onSubmitSuccess={() => setResult("Appointment details validated (local demo)")}
                onSubmitFailed={() => setResult("Check the required information.")}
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
                    label="Contact"
                    required
                    rules={value => Boolean(String(value ?? "").trim()) || "Enter a contact name."}
                  >
                    <MpInput
                      value={String(model.name ?? "")}
                      onValueChange={value => update("name", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      aria-label="Contact"
                      placeholder="Enter a name"
                      clearable
                    />
                  </MpFormItem>
                  <MpFormItem field="phone" label="Mobile number" help="Used only to contact you about this appointment.">
                    <MpInput
                      value={String(model.phone ?? "")}
                      onValueChange={value => update("phone", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      aria-label="Mobile number"
                      type="tel"
                    />
                  </MpFormItem>
                  <MpFormItem field="city" label="Appointment city">
                    <MpSelect
                      value={String(model.city ?? "")}
                      onValueChange={value => update("city", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      options={cities}
                      needConfirm={editMode === "popup"}
                      aria-label="Appointment city"
                    />
                  </MpFormItem>
                  <MpFormItem field="location" label="Experience center">
                    <MpCascader
                      value={(model.location ?? []) as string[]}
                      onValueChange={value => update("location", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      options={locations}
                      needConfirm={editMode === "popup"}
                      pathMode
                      aria-label="Experience center"
                    />
                  </MpFormItem>
                  <MpFormItem field="date" label="Appointment date">
                    <MpDate
                      value={String(model.date ?? "")}
                      onValueChange={value => update("date", value)}
                      popupContainer={previewRoot ?? false}
                      variant={fieldVariant}
                      aria-label="Appointment date"
                    />
                  </MpFormItem>
                  <MpFormItem field="range" label="Trip dates">
                    <MpDateRange
                      value={(model.range ?? []) as string[]}
                      onValueChange={value => update("range", value)}
                      popupContainer={previewRoot ?? false}
                      variant={fieldVariant}
                      aria-label="Trip dates"
                    />
                  </MpFormItem>
                  <MpFormItem field="time" label="Appointment time" help="09:00-18:00, every 15 minutes">
                    <MpTime
                      value={String(model.time ?? "")}
                      onValueChange={value => update("time", value)}
                      popupContainer={previewRoot ?? false}
                      variant={fieldVariant}
                      min="09:00:00"
                      max="18:00:00"
                      step={{ minute: 15, second: 60 }}
                      aria-label="Appointment time"
                    />
                  </MpFormItem>
                  <MpFormItem field="passengers" label="Party size">
                    <MpInputNumber
                      value={Number(model.passengers ?? 2)}
                      onValueChange={value => update("passengers", Number(value) || 1)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      min={1}
                      max={6}
                      aria-label="Party size"
                    />
                  </MpFormItem>
                  <MpFormItem field="service" label="Experience type">
                    <MpRadioGroup
                      value={String(model.service ?? "test-drive")}
                      onValueChange={value => update("service", value)}
                      popupContainer={previewRoot ?? false}
                    >
                      <MpRadio value="test-drive">Test drive</MpRadio>
                      <MpRadio value="showroom">Showroom preview</MpRadio>
                    </MpRadioGroup>
                  </MpFormItem>
                  <MpFormItem field="features" label="Services of interest">
                    <MpCheckboxGroup
                      value={(model.features ?? []) as string[]}
                      onValueChange={value => update("features", value)}
                      popupContainer={previewRoot ?? false}
                    >
                      <MpCheckbox value="charging">Charging services</MpCheckbox>
                      <MpCheckbox value="finance">Financing options</MpCheckbox>
                    </MpCheckboxGroup>
                  </MpFormItem>
                  <MpFormItem field="notice" label="Receive appointment reminders">
                    <MpSwitch
                      value={Boolean(model.notice)}
                      onValueChange={value => update("notice", Boolean(value))}
                      popupContainer={previewRoot ?? false}
                      aria-label="Receive appointment reminders"
                    />
                  </MpFormItem>
                  <MpFormItem field="note" label="Other requests">
                    <MpTextarea
                      value={String(model.note ?? "")}
                      onValueChange={value => update("note", value)}
                      variant={fieldVariant}
                      popupContainer={previewRoot ?? false}
                      aria-label="Other requests"
                      placeholder="Examples: child seat or accessibility requirements"
                      maxLength={200}
                      showWordLimit
                    />
                  </MpFormItem>
                  <MpFormItem label="Additional attachments" help="Uploads are simulated locally; up to 3 files.">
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
                    <MpCollapseItem title="Current form data" name="details">
                      <pre aria-label="Form data" style={{ overflowX: "auto", margin: 0 }}>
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
                          Submit appointment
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
                          Reset form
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
                aria-label="Async close validation"
              >
                {({ close, pending }) => (
                  <div style={{ padding: 16, background: "var(--mp-sys-color-surface-overlay)" }}>
                    <header data-popup-swipe-handle style={{ paddingBlock: 8, fontWeight: 600 }}>
                      Drag here to close · Async guard
                    </header>
                    <MpSpace direction="column" size={8} align="stretch">
                      <MpInput editMode="direct" defaultValue="Draft retained after close was rejected" aria-label="Close validation draft" />
                      <MpButton disabled={pending} onClick={() => void close()}>
                        {pending ? "Checking…" : "Close popup"}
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
