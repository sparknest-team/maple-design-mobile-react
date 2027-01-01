import { useState } from "react";
import type { MenuOptionData, MenuProps, MenuValue } from "@maple-design/ui-react/menu";

type OptionRenderContext = Parameters<NonNullable<MenuProps["optionLabel"]>>[0];

const status = ({ active }: OptionRenderContext) => (active ? "当前项已选中" : "当前项未选中");

const options: MenuOptionData[] = [
  {
    label: "设置",
    value: "settings",
    extra: status,
    children: [
      { label: "账户", value: "account", extra: status },
      { label: "通知", value: "notifications", extra: status },
    ],
  },
  { label: "帮助", value: "help", extra: status },
];

const helpLabel = ({ active }: OptionRenderContext) =>
  active ? "帮助（已选中）" : "帮助（未选中，仅视觉强调）";

export default function RenderActiveMenuChoice() {
  const [selectedValue, setSelectedValue] = useState<MenuValue>("account");

  return (
    <>
      <p>当前值：{String(selectedValue)}。默认选中“账户”；父分支“设置”处于选中路径，但 active=false。</p>
      <MpSpace wrap>
        <MpMenu
          value={selectedValue}
          onChange={setSelectedValue}
          options={options}
          hideOnSelect={false}
          submenuTrigger="click"
        >
          <MpButton>渲染函数中的 active</MpButton>
        </MpMenu>
        <MpMenu
          value={selectedValue}
          onChange={setSelectedValue}
          options={options}
          hideOnSelect={false}
          submenuTrigger="click"
          optionExtra={({ active }) => (
            <MpTag status={active ? "primary" : "default"}>
              {active ? "当前项已选中" : "当前项未选中"}
            </MpTag>
          )}
        >
          <MpButton>作用域插槽中的 active</MpButton>
        </MpMenu>
        <MpMenu
          value={selectedValue}
          onChange={setSelectedValue}
          hideOnSelect={false}
          content={
            <>
              <MpMenuOption value="account">
                {({ active }) => <>账户：{active ? "已选中" : "未选中"}</>}
              </MpMenuOption>
              <MpMenuOption value="help" label={helpLabel} highlight />
            </>
          }
        >
          <MpButton>自定义子项与 highlight</MpButton>
        </MpMenu>
      </MpSpace>
    </>
  );
}
