import { useCallback, useEffect, useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const labels = {
  popup: "Popup", picker: "Picker", actions: "ActionSheet", keyboard: "NumberKeyboard",
  tabs: "TabBar", floating: "FloatingPanel", fab: "Fab", editor: "Field editor",
};
type Consumer = keyof typeof labels;
const consumerOptions = Object.entries(labels).map(([value, label]) => ({ value, label }));
const selectors = {
  popup: ".mp-popup__content",
  picker: ".mp-popup__content",
  actions: ".mp-popup__content",
  keyboard: ".mp-popup__content",
  tabs: ".mp-tab-bar",
  floating: ".mp-floating-panel",
  fab: "[class*=mp-fab--position-]",
  editor: ".mp-field-presentation__panel",
};
const people = [{ value: "a", label: "Alice" }, { value: "b", label: "Bob" }];
const columns = [people.map(item => ({ text: item.label, value: item.value }))];
const actions = people.map(item => ({ name: item.label }));

export default function SafeAreaComponents() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><ComponentPreview /></MpLocaleProvider>;
}

function ComponentPreview() {
  const [active, setActive] = useState<Consumer>("popup");
  const [open, setOpen] = useState(false);
  const [measurements, setMeasurements] = useState("");
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [insets, setInsets] = useState({ left: 44, right: 12, bottom: 24 });
  const [person, setPerson] = useState("a");
  const overlay = active === "popup" || active === "picker" || active === "actions" || active === "keyboard";
  const layer = { open, onOpenChange: setOpen, popupContainer: host ?? undefined, lockScroll: false };
  const measure = useCallback(() => {
    const element = host?.querySelector(selectors[active]);
    const style = element?.ownerDocument.defaultView?.getComputedStyle(element);
    if (style && element?.getClientRects().length) {
      setMeasurements(`Padding ${style.padding} · Margin ${style.margin} · Bottom ${style.bottom}`);
    }
  }, [host, active]);
  useEffect(() => {
    const view = host?.ownerDocument.defaultView;
    if (!host || !view) return;
    const observer = new view.MutationObserver(measure);
    observer.observe(host, { attributes: true, childList: true, subtree: true });
    const frame = view.requestAnimationFrame(measure);
    return () => {
      view.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [host, measure, insets]);
  return (
    <MpSpace direction="column" size={12}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Component">
          <MpSelect
            editMode="direct"
            aria-label="Component"
            value={active}
            options={consumerOptions}
            onValueChange={next => {
              if (typeof next === "string" && next in labels) {
                setActive(next as Consumer);
                setOpen(false);
                setMeasurements("");
              }
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpSpace wrap size={8} align="flex-end">
        {(["left", "right", "bottom"] as const).map(edge => {
          const edgeLabel = { left: "Left", right: "Right", bottom: "Bottom" }[edge];
          return (
            <MpFormItem key={edge} layout="vertical" size="sm" label={edgeLabel}>
              <MpInputNumber
                editMode="direct"
                aria-label={edgeLabel}
                min={0}
                max={120}
                value={insets[edge]}
                onValueChange={next => {
                  const value = Math.max(0, Math.min(120, Number(next) || 0));
                  setInsets(current => ({ ...current, [edge]: value }));
                }}
              />
            </MpFormItem>
          );
        })}
        <MpButton size="sm" variant="outline" onClick={() => setInsets(current => ({ ...current, left: current.right, right: current.left }))}>
          Swap sides
        </MpButton>
        <MpButton size="sm" variant="outline" onClick={() => setInsets({ left: 0, right: 0, bottom: 0 })}>
          Clear insets
        </MpButton>
      </MpSpace>
      <MpSafeArea ref={setHost} edges={[]} insets={insets} style={{ position: "relative", transform: "translateZ(0)",
        minHeight: 290, border: "1px solid currentColor", background: "Canvas", color: "CanvasText", overflow: "hidden" }}>
        {overlay && <div style={{ padding: 8 }}><MpButton size="sm" onClick={() => setOpen(true)}>Open component</MpButton></div>}
        {host && active === "popup" && <MpPopup {...layer} placement="bottom" aria-label="Safe area preview"
          safeAreaInsetBottom safeAreaInsetLeft safeAreaInsetRight>
          {({ close }) => <div style={{ padding: 8 }}><MpButton size="sm" variant="outline" onClick={() => { measure(); void close(); }}>Measure and close</MpButton></div>}
        </MpPopup>}
        {host && active === "picker" && <MpPicker {...layer} columns={columns} dynamic safeArea />}
        {host && active === "actions" && <MpActionSheet {...layer} safeArea actions={actions} closeOnClickAction />}
        {host && active === "keyboard" && <MpNumberKeyboard {...layer} safeArea title="Number pad" />}
        {active === "tabs" && <MpTabBar safeArea defaultValue="home">
          <MpTabBarItem name="home" label="Home" /><MpTabBarItem name="profile" label="Profile" />
        </MpTabBar>}
        {host && active === "floating" && <MpFloatingPanel popupContainer={host} safeArea anchors={[120, 230]} defaultValue={120}>
          <p style={{ padding: 12, margin: 0 }}>Drag the panel to change its height.</p>
        </MpFloatingPanel>}
        {host && active === "fab" && <MpFab popupContainer={host} safeArea aria-label="Quick actions" />}
        {host && active === "editor" && <MpSelect editMode="popup" popupContainer={host} aria-label="Contact" options={people}
          value={person} onValueChange={value => setPerson(String(value ?? ""))} />}
      </MpSafeArea>
      <MpSpace align="center" size={12}>
        <MpButton size="sm" variant="outline" onClick={measure}>Measure spacing</MpButton>
        <p role="status" aria-label="Component spacing" style={{ margin: 0 }}>{measurements || "Open a component to measure it."}</p>
      </MpSpace>
    </MpSpace>
  );
}
