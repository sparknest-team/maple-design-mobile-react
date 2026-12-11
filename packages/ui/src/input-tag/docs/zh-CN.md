# 配送城市

输入部分城市名称，按 Enter 选中候选项。也可以输入新的城市名称并按 Enter 添加。

```tsx
import { useState } from "react";
import { type InputTagValue } from "@maple-design/ui-react/input-tag";

export default function DeliveryCities() {
  const [cities, setCities] = useState<InputTagValue>(["上海"]);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(false);
  return (
    <div>
      <label>
        <input type="checkbox" checked={dialog} onChange={event => setDialog(event.target.checked)} />
        在弹层中编辑
      </label>
      <MpInputTag aria-label="配送城市" placeholder="搜索或添加城市" hint={false}
        editMode={dialog ? "popup" : "direct"} value={cities} onValueChange={setCities}
        inputValue={query} onInputValueChange={setQuery} clearable uniqueValue
        options={[{ isGroup: true, label: "华东", options: ["上海", "杭州", "苏州"] }]} />
      <button type="button" onMouseDown={event => event.preventDefault()} onClick={() => setQuery("杭州")}>
        搜索杭州
      </button>
    </div>
  );
}
```

## 搜索和选择

传入数组时，InputTag 按候选名称筛选。传入异步函数时，组件调用 `options(query, { signal })`，由函数返回候选数组。可以把 `signal` 传给 `fetch`；用户继续输入或关闭候选列表时，组件会取消旧请求。加载失败时通过 `onLoadError(error)` 通知调用方。

选中候选项会触发 `onSelect(value, option)`。`option.raw` 保留原始对象，`option.index` 是当前候选源中按值去重后的位置，从 0 开始。分组按出现顺序展开，筛选不会改变这个位置。远程搜索以本次返回的数组为候选源。

使用输入法时，按 Enter 确认候选字后，再按 Enter 可添加标签。若父组件在选字期间替换 `inputValue`，或将字段设为只读或禁用，组件会丢弃本次草稿并显示当前输入值。

受控标签值通过 `onValueChange(value)` 回填，随后触发带原始事件的 `onChange(value, event)`。在弹层中修改的标签，确认后才触发值回调。

点击标签文字或字段空白处可聚焦输入框并继续输入。标签关闭按钮和自定义按钮仍按各自的操作执行。

按 Escape 可收起当前搜索词的候选列表。输入框仍有焦点时，更新受控 `inputValue` 会打开新搜索词的结果。

页面或外层滚动容器滚动时，候选列表会跟随输入框。

- [粘贴链接并获取标题](../example/demos/LinkTitle.zh-CN.tsx)
- [异步恢复已保存的成员名称](../example/demos/AsyncFallbackRestore.zh-CN.tsx)

[API 参考](api.zh-CN.md)
