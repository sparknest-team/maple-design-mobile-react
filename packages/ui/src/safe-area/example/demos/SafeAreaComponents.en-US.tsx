import { useEffect, useMemo, useState } from "react";
import { SafeArea } from "@maple-design/ui-react/safe-area";
import { enUS } from "@maple-design/ui-react/locale";

const consumers = [
  "popup",
  "picker",
  "action-sheet",
  "number-keyboard",
  "tab-bar",
  "floating-panel",
  "fab",
  "field-editor",
] as const;

type Consumer = (typeof consumers)[number];

interface MeasurementRow {
  key: string;
  component: string;
  padding: string;
  margin: string;
  bottom: string;
}

const tableColumns = [
  { title: "Component", dataIndex: "component" },
  { title: "Padding", dataIndex: "padding" },
  { title: "Margin", dataIndex: "margin" },
  { title: "Bottom", dataIndex: "bottom" },
];

export default function SafeAreaComponents() {
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <AffectedComponentsPreview />
    </MpLocaleProvider>
  );
}

function AffectedComponentsPreview() {
  const [bottom, setBottom] = useState(34);
  const [left, setLeft] = useState(12);
  const [right, setRight] = useState(72);
  const [active, setActive] = useState<Consumer>("popup");
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [person, setPerson] = useState("a");
  const [measurements, setMeasurements] = useState<MeasurementRow[]>([]);

  const insets = useMemo(() => ({ top: 0, bottom, left, right }), [bottom, left, right]);

  function applyPreset(side: "left" | "right" | "zero") {
    setLeft(side === "left" ? 72 : side === "right" ? 12 : 0);
    setRight(side === "right" ? 72 : side === "left" ? 12 : 0);
    setBottom(side === "zero" ? 0 : 34);
  }

  useEffect(() => {
    if (!host) return;
    SafeArea.setInsets(insets, host);
    return () => {
      SafeArea.setInsets(null, host);
    };
  }, [host, insets]);

  function measure() {
    const elements = Array.from(
      host?.querySelectorAll<HTMLElement>(
        ".mp-popup__content, .mp-picker, .mp-tab-bar, .mp-floating-panel, .mp-fab, .mp-field-presentation__panel",
      ) ?? [],
    );
    setMeasurements(
      elements.map((element, index) => {
        const style = getComputedStyle(element);
        return {
          key: `${active}-${index}`,
          component: active,
          padding: style.padding,
          margin: style.margin,
          bottom: style.bottom,
        };
      }),
    );
  }

  const isOverlayConsumer = ["popup", "picker", "action-sheet", "number-keyboard"].includes(active);

  return (
    <MpSpace direction="column" align="stretch">
      <div>
        Bottom px{" "}
        <MpInputNumber
          editMode="direct"
          aria-label="Bottom px"
          value={bottom}
          min={0}
          max={80}
          onValueChange={value => setBottom(Math.max(0, Math.min(80, Number(value) || 0)))}
        />
      </div>
      <div>
        Left px{" "}
        <MpInputNumber
          editMode="direct"
          aria-label="Left px"
          value={left}
          min={0}
          max={120}
          onValueChange={value => setLeft(Math.max(0, Math.min(120, Number(value) || 0)))}
        />
      </div>
      <div>
        Right px{" "}
        <MpInputNumber
          editMode="direct"
          aria-label="Right px"
          value={right}
          min={0}
          max={120}
          onValueChange={value => setRight(Math.max(0, Math.min(120, Number(value) || 0)))}
        />
      </div>
      <MpSpace wrap>
        <MpButton onClick={() => applyPreset("right")}>Duo · Right</MpButton>
        <MpButton onClick={() => applyPreset("left")}>Duo · Left</MpButton>
        <MpButton onClick={() => applyPreset("zero")}>Zero</MpButton>
      </MpSpace>
      <p>Duo asymmetric simulation; values are not device constants.</p>
      <MpFormItem layout="vertical" size="sm" label="active">
        <MpSelect
          editMode="direct"
          clearable={false}
          aria-label="active"
          value={active}
          options={consumers.map(value => ({ value, label: value }))}
          onValueChange={value => {
            if (typeof value === "string" && (consumers as readonly string[]).includes(value)) {
              setActive(value as Consumer);
              setOpen(false);
            }
          }}
        />
      </MpFormItem>
      <MpCollapse>
        <MpCollapseItem title="Inspect spacing" name="details">
          <MpSpace direction="column" size={12} align="stretch">
            <div>
              <MpButton onClick={measure}>Measure current values</MpButton>
            </div>
            {measurements.length > 0 ? (
              <div style={{ maxWidth: "100%", overflowX: "auto" }}>
                <MpTable columns={tableColumns} data={measurements} pagination={false} />
              </div>
            ) : (
              <p style={{ margin: 0 }}>Open a component, then measure.</p>
            )}
          </MpSpace>
        </MpCollapseItem>
      </MpCollapse>
      <div
        ref={setHost}
        aria-label="Component safe-area preview"
        style={{
          position: "relative",
          transform: "translateZ(0)",
          height: 340,
          overflow: "hidden",
          border: "1px solid var(--mp-sys-color-border-default)",
        }}
      >
        <MpSafeArea edges={[]}>
          <p style={{ paddingInline: 12 }}>Local host: {JSON.stringify(insets)}</p>
          {isOverlayConsumer && (
            <div style={{ paddingInline: 12 }}>
              <MpButton onClick={() => setOpen(true)}>Open</MpButton>
            </div>
          )}
          {host && active === "popup" && (
            <MpPopup
              open={open}
              onOpenChange={setOpen}
              placement="bottom"
              popupContainer={host}
              lockScroll={false}
              safeAreaInsetBottom
              safeAreaInsetLeft
              safeAreaInsetRight
            >
              <div style={{ padding: 16 }}>Popup consumes bottom, left and right.</div>
            </MpPopup>
          )}
          {host && active === "picker" && (
            <MpPicker
              open={open}
              onOpenChange={setOpen}
              dynamic
              popupContainer={host}
              columns={[[{ text: "Alice", value: "a" }, { text: "Bob", value: "b" }]]}
              safeArea
            />
          )}
          {host && active === "action-sheet" && (
            <MpActionSheet
              open={open}
              onOpenChange={setOpen}
              popupContainer={host}
              lockScroll={false}
              actions={[{ name: "Alice" }, { name: "Bob" }]}
              safeArea
            />
          )}
          {host && active === "number-keyboard" && (
            <MpNumberKeyboard
              open={open}
              onOpenChange={setOpen}
              popupContainer={host}
              lockScroll={false}
              safeArea
              title="Keyboard"
            />
          )}
          {active === "tab-bar" && (
            <MpTabBar safeArea defaultValue="home">
              <MpTabBarItem name="home" label="Home" />
              <MpTabBarItem name="profile" label="Profile" />
            </MpTabBar>
          )}
          {host && active === "floating-panel" && (
            <MpFloatingPanel anchors={[140, 240]} popupContainer={host} safeArea>
              <p style={{ padding: 12, margin: 0 }}>Bottom, left and right padding</p>
            </MpFloatingPanel>
          )}
          {host && active === "fab" && <MpFab popupContainer={host} safeArea aria-label="Quick actions" />}
          {host && active === "field-editor" && (
            <div style={{ paddingInline: 12 }}>
              <MpSelect
                value={person}
                onValueChange={value => setPerson(String(value ?? "a"))}
                editMode="popup"
                popupContainer={host}
                options={[
                  { value: "a", label: "Alice" },
                  { value: "b", label: "Bob" },
                ]}
              />
            </div>
          )}
        </MpSafeArea>
      </div>
    </MpSpace>
  );
}
