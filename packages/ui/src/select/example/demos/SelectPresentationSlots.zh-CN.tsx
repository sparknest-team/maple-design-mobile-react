import { useState } from "react";
const options = [
  { value: "dev", label: "研发" },
  { value: "design", label: "设计" },
  { value: "ops", label: "运营", disabled: true },
];
export default function SelectPresentationSlots() {
  const [value, setValue] = useState<string[]>(["dev"]);
  const [selectedSlot, setSelectedSlot] = useState(false);
  const [triggerSlot, setTriggerSlot] = useState(false);
  const [clears, setClears] = useState(0);
  return (
    <MpSpace direction="column">
      <MpSpace>
        <MpCheckbox
          checked={selectedSlot}
          onValueChange={(next) => setSelectedSlot(next === true)}
        >
          自定义已选区
        </MpCheckbox>
        <MpCheckbox
          checked={triggerSlot}
          onValueChange={(next) => setTriggerSlot(next === true)}
        >
          自定义触发器
        </MpCheckbox>
      </MpSpace>
      <MpSelect
        value={value}
        onValueChange={(next) =>
          setValue(Array.isArray(next) ? next.map(String) : [])
        }
        options={options}
        multiple
        filterable
        clearable
        placeholder="复杂插槽审查"
        style={{ width: "320px" }}
        aria-label="复杂插槽审查"
        prefix={<MpTag>前缀</MpTag>}
        suffix={<MpTag>后缀</MpTag>}
        header={<MpTag>菜单页头</MpTag>}
        footer={<MpTag>菜单页脚</MpTag>}
        renderOption={(data) => <MpTag>选项：{data.label}</MpTag>}
        renderLabel={(data) => <MpTag>已选：{data.label}</MpTag>}
        renderClearIcon={({ buttonProps: { type: _type, ...restProps } }) => (
          <MpButton
            {...restProps}
            size="xs"
            onClick={(event) => {
              setClears((count) => count + 1);
              restProps.onClick?.(event);
            }}
          >
            插槽清空
          </MpButton>
        )}
        renderArrowIcon={() => <MpTag>展开</MpTag>}
        renderSearchIcon={() => <MpTag>搜索</MpTag>}
        loadingIcon={<MpTag>加载</MpTag>}
        renderEmpty={() => <MpTag>无匹配选项</MpTag>}
        renderRead={({ text }) => <MpTag>阅读：{text}</MpTag>}
        renderSelected={
          selectedSlot
            ? () => <MpTag>已选区域：{value.join(" / ")}</MpTag>
            : undefined
        }
        renderTrigger={
          triggerSlot
            ? ({ buttonProps: { type: _type, ...restProps } }) => (
                <MpButton {...restProps}>插槽打开选择器</MpButton>
              )
            : undefined
        }
      />
      <p role="status">
        当前值：{JSON.stringify(value)}；插槽清空：{clears}
      </p>
    </MpSpace>
  );
}
