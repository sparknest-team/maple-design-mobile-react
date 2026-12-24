import { useState } from "react";
import type { MenuOptionData, MenuStrategy } from "@maple-design/ui-react/menu";

const options: MenuOptionData[] = [
  {
    label: "Actions",
    children: [
      {
        label: "Export",
        children: [
          { label: "CSV", value: "csv" },
          { label: "JSON", value: "json" },
        ],
      },
      { label: "Copy", value: "copy" },
    ],
  },
];

export default function FixedFileMenu() {
  const [strategy, setStrategy] = useState<MenuStrategy>("fixed");

  return (
    <MpSpace direction="column">
      <MpButton onClick={() => setStrategy(current => (current === "fixed" ? "absolute" : "fixed"))}>
        Toggle positioning: {strategy}
      </MpButton>
      <MpMenu
        strategy={strategy}
        options={options}
        submenuTrigger="click"
        footer={
          <MpButton
            variant="text"
            onClick={event => {
              event.stopPropagation();
              setStrategy(current => (current === "fixed" ? "absolute" : "fixed"));
            }}
          >
            Switch while open: {strategy}
          </MpButton>
        }
      >
        <MpButton>Open three-level menu</MpButton>
      </MpMenu>
      <small>
        The strategy applies to every submenu. The mounting container is controlled separately by popupContainer.
      </small>
    </MpSpace>
  );
}
