import { useState } from "react";
import type { MenuOptionData, MenuProps, MenuValue } from "@maple-design/ui-react/menu";

type OptionRenderContext = Parameters<NonNullable<MenuProps["optionLabel"]>>[0];

const status = ({ active }: OptionRenderContext) =>
  active ? "Current item selected" : "Current item unselected";

const options: MenuOptionData[] = [
  {
    label: "Settings",
    value: "settings",
    extra: status,
    children: [
      { label: "Account", value: "account", extra: status },
      { label: "Notification", value: "notifications", extra: status },
    ],
  },
  { label: "Help", value: "help", extra: status },
];

const helpLabel = ({ active }: OptionRenderContext) =>
  active ? "Help (selected)" : "Help (unselected, visually highlighted)";

export default function RenderActiveMenuChoice() {
  const [selectedValue, setSelectedValue] = useState<MenuValue>("account");

  return (
    <>
      <p>
        Current value: {String(selectedValue)}. Account is selected by default. Settings is on the active path, but
        active=false.
      </p>
      <MpSpace wrap>
        <MpMenu
          value={selectedValue}
          onChange={setSelectedValue}
          options={options}
          hideOnSelect={false}
          submenuTrigger="click"
        >
          <MpButton>in the render function active</MpButton>
        </MpMenu>
        <MpMenu
          value={selectedValue}
          onChange={setSelectedValue}
          options={options}
          hideOnSelect={false}
          submenuTrigger="click"
          optionExtra={({ active }) => (
            <MpTag status={active ? "primary" : "default"}>
              {active ? "Current item selected" : "Current item unselected"}
            </MpTag>
          )}
        >
          <MpButton>in the scoped slot active</MpButton>
        </MpMenu>
        <MpMenu
          value={selectedValue}
          onChange={setSelectedValue}
          hideOnSelect={false}
          content={
            <>
              <MpMenuOption value="account">
                {({ active }) => <>Account: {active ? "Selected" : "Unselected"}</>}
              </MpMenuOption>
              <MpMenuOption value="help" label={helpLabel} highlight />
            </>
          }
        >
          <MpButton>Custom items and highlight</MpButton>
        </MpMenu>
      </MpSpace>
    </>
  );
}
