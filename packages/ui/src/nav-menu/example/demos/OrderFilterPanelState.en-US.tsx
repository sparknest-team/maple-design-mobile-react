import { useRef, useState } from "react";
import type { NavMenuInstance, NavMenuOption } from "@maple-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "Any" },
  { key: "design", label: "Design resources" },
];

export default function OrderFilterPanelState() {
  const menu = useRef<NavMenuInstance>(null);
  const [unmountOnClose, setUnmountOnClose] = useState(false);

  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSpace>
        <span>Unmount on close</span>
        <MpSwitch value={unmountOnClose} onValueChange={v => setUnmountOnClose(v === true)} aria-label="Unmount on close" />
        <MpButton onClick={() => menu.current?.close()}>Close current panel</MpButton>
      </MpSpace>
      <MpNavMenu ref={menu} mode="horizontal" aria-label="Panel state menu">
        <MpNavMenuItem
          label="Draft form"
          unmountOnClose={unmountOnClose}
          renderContent={({ close }) => (
            <MpSpace direction="column" style={{ width: "100%" }}>
              <MpInput defaultValue="" placeholder="Enter text, close, then reopen to see the draft." aria-label="Panel draft" />
              <MpButton onClick={close}>Close and return to trigger</MpButton>
            </MpSpace>
          )}
        />
        <MpNavMenuItem label="Category" options={options} />
      </MpNavMenu>
      <p style={{ margin: 0 }}>
        The panel keeps its draft by default. Unmount on close to recreate it next time. Closing leaves applied filters unchanged.
      </p>
    </MpSpace>
  );
}
