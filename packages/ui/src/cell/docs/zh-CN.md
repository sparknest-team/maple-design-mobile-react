# 单元格

可点击的单元格为主内容提供键盘操作，默认支持 Enter 和空格。示例通过 onKeyDown 可以取消 Enter 激活。尾部固定按钮停止事件冒泡，固定地址和打开详情可分别操作。

```tsx
import { useState } from "react";

export default function AddressCell() {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [spaceOnly, setSpaceOnly] = useState(false);
  return (
    <div>
      <MpCheckbox
        checked={spaceOnly}
        onValueChange={(next) => setSpaceOnly(next === true)}
      >
        键盘操作仅使用空格
      </MpCheckbox>
      <MpCell
        title="配送地址"
        description="北门入口"
        clickable
        ripple
        border
        borderOffset={16}
        actionAriaLabel="查看配送地址"
        onKeyDown={(event) => {
          if (spaceOnly && event.key === "Enter") event.preventDefault();
        }}
        onClick={() => setOpen((value) => !value)}
        extra={
          <MpButton
            size="sm"
            status={pinned ? "primary" : "default"}
            variant={pinned ? "tonal" : "outline"}
            aria-pressed={pinned}
            onKeyDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              setPinned((value) => !value);
            }}
          >
            固定地址
          </MpButton>
        }
      />
      <MpCell title="预约配送" description="工作日 9:00–18:00" />
      {open && <p>请从北门入口配送。</p>}
    </div>
  );
}
```

| 属性 | 行为 |
| --- | --- |
| `clickable`、`ripple` | 启用涟漪时默认开启主操作。显式设置 `clickable={false}` 可以保留涟漪并关闭键盘操作。 |
| `actionAriaLabel` | 为内部操作区提供可访问名称，未设置时回退到根元素的 `aria-label`。如果根元素使用 `role="button"`，根元素接管键盘操作，此时可用 `tabIndex={0}` 将其加入 Tab 顺序。 |
| `border`、`borderOffset` | 控制底部分隔线和两侧缩进。数值按像素处理，也可以使用 CSS 长度字符串。 |
| `icon`、`iconContent` | 通过名称使用 IconProvider 中注册的图标；传入 iconContent 可替换图标内容。 |
| `children`、`descriptionContent`、`extra` | 分别替换标题、描述或添加独立的右侧内容。对应的样式入口为 titleClass、descriptionClass、extraClass 和 iconClass。 |
