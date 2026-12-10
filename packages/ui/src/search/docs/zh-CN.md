# Search

使用 editMode="popup" 在弹层中搜索站点。提交时从 onSearch 的结果中读取 modelValue 和 recentSearches，分别更新当前站点和历史列表。

```tsx
import { useState } from "react";

export default function FindStop() {
  const [history, setHistory] = useState(["河口", "港湾"]);
  const [stop, setStop] = useState("");
  const [reading, setReading] = useState(false);
  return <MpForm readPretty emptyText="尚未选择站点">
    <label><input type="checkbox" checked={reading} onChange={event => setReading(event.target.checked)}/> 阅读模式</label>
    <MpSearch readPretty={reading ? undefined : false} renderLabel={() => <strong>搜索站点</strong>} recentSearches={history} editMode="popup" clearable
      onSearch={result => {
        setHistory(result.recentSearches);
        setStop(result.modelValue ?? "");
      }}/>
    <output aria-label="当前站点">{stop}</output>
  </MpForm>;
}
```

可用 `renderLabel` 自定义关键词输入框的标签；打开历史弹层后，标签会关联弹层内的输入框。事件回调用 `SearchEmits`，自定义内容用 `SearchSlots`，聚焦和失焦实例方法用 `SearchExpose`。

等待搜索结果时，设置 `loading` 可以阻止重复提交并收起历史记录。用户仍可编辑或清空关键词。加载结束后，下一次搜索会使用父组件已接受的值。

使用 React 的 `Activity` 隐藏搜索区域时，尚未触发的搜索会取消。恢复显示后，关键词保留，历史记录保持收起。再次聚焦输入框即可查看历史。

用 `buttonProps={{ htmlType: "submit", form: "results" }}` 可让搜索按钮提交指定表单。使用链接时传入 `component: "a"` 和 `href`。在按钮的 `onClick` 中调用 `event.preventDefault()` 可以同时取消默认操作和本次搜索。

`onInput(text, event)` 通知正在输入的内容，`onValueChange(value)` 提议关键词，`onChange(value, event)` 通知提交后的变更。取消只提交一次清空结果。阅读态通过 `renderRead({ value, text })` 获取当前关键词和文本，`null` 对应空字符串。

[API 参考](api.zh-CN.md)
