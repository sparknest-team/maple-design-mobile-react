# 卡片

```tsx
import { useState } from "react";

export default function DeliveryCard() {
  const [open, setOpen] = useState(false);
  return (
    <section>
      <MpButton size="sm" onClick={() => setOpen(true)}>
        编辑配送备注
      </MpButton>
      <MpCard
        title="配送详情"
        headingLevel={3}
        floating={open}
        onFloatingChange={setOpen}
        closeButtonAriaLabel="关闭详情"
        floatingContent={
          <label>
            配送备注 <MpInput editMode="direct" defaultValue="请按门铃" />
          </label>
        }
      >
        预计周五送达
      </MpCard>
    </section>
  );
}
```

在浮动卡片内用键盘打开 Menu 后，第一次按 Escape 会关闭菜单，焦点回到菜单按钮。再按一次会关闭卡片，焦点回到打开卡片的按钮。卡片内通过 `showModal()` 打开的原生对话框也会先接收 Escape。

卡片展开期间可以更新 `floatingDuration`。编辑器会保留焦点和当前输入，收起时使用最新时长。系统开启「减少动态效果」后，卡片会直接完成位置切换。

启用 `ripple` 时，卡片会等待 500ms 再展开。等待期间若输入框获得焦点，卡片会立即显示它。按 Escape 可以取消展开。系统启用「减少动态效果」时会跳过等待和渐显。
