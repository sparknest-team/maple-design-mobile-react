# PeopleSelect

使用人员 ID 或按顺序排列的 ID 数组作为选中值。候选数据通过 options 提供。`readPretty` 提供纯阅读展示；`fallbackOption` 可为候选列表以外的人员提供名称和头像。

弹层中的多选在确认前保留为草稿。搜索结果更新时，编辑器保留草稿里已选人员的姓名。`fallbackOption={false}` 时编辑器不生成回退选项，关闭的入口按选择顺序用 `emptyText`（默认 `'-'`）显示未匹配的人员。

## 审核负责人

```tsx
import { useState } from "react";
import type { PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people = [{ value: "lin", label: "林晨" }, { value: "ada", label: "Ada" }];

export default function ReviewOwners() {
  const [owners, setOwners] = useState<PeopleSelectValue>(["lin"]);
  return <>
    <MpPeopleSelect aria-label="审核负责人" multiple clearable options={people} value={owners} onChange={setOwners} />
    <MpPeopleSelect readPretty multiple options={people} value={owners} />
  </>;
}
```

## 切换人员数据源

替换加载函数会取消旧请求，并从空查询加载新目录。调用实例的 refresh() 可重新加载初始候选。

```tsx
import { useState } from "react";
import type { PeopleSelectProps } from "@maple-design/ui-react/people-select";

const directories = [
  [{ value: "lin", label: "林晨" }],
  [{ value: "ada", label: "Ada" }],
];
const loaders: Extract<PeopleSelectProps["options"], (...args: never[]) => unknown>[] = directories.map(people =>
  async (query, { signal }) => {
    signal.throwIfAborted();
    return people.filter(person => person.label.toLowerCase().includes(query.toLowerCase()));
  }
);

export default function TeamDirectory() {
  const [team, setTeam] = useState(0);
  return <section>
    <MpButton onClick={() => setTeam(current => 1 - current)}>切换团队</MpButton>
    <output>团队 {team + 1}</output>
    <MpPeopleSelect aria-label="审核人员" editMode="direct" options={loaders[team]} clearable />
  </section>;
}
```

从包根入口或 `/people-select` 子路径导入 `peopleSelectProps`。省略初始值时，单选使用空字符串，多选为每个实例创建空数组。可用 `PeopleSelect.setPropsDefaults` 配置默认值，实例属性优先。

自定义人员标签、阅读态和联系按钮时，可以用 `PeopleSelectSlots` 声明渲染函数。`PeopleSelectEmits` 提供事件回调类型，包括选项加载失败和联系操作失败。`PeopleSelectExpose` 实例提供 `focus()`、`blur()` 和异步的 `refresh()`。

## 连续搜索

等待下一次防抖查询发送时，旧结果不会成为当前候选。示例中的模拟服务会继续返回旧响应。[加载函数示例](../example/demos/OptionsLoader.zh-CN.tsx)

[API 参考](api.zh-CN.md)
