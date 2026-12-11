import { useState } from "react";

async function beforeChange(value: string | number) {
  if (value === 3) return false;
  if (value === 4) throw new Error("示例：选择失败");
  await new Promise((resolve) => setTimeout(resolve, value === 1 ? 1200 : 250));
  return true;
}

export default function TabBarGuard() {
  const [active, setActive] = useState<string | number>(0);
  return (
    <>
      <p>
        先点慢速（1.2 秒），再点快速（0.25
        秒），最终只切到快速。拒绝和异常都会保持当前选中。等待时点击当前标签可取消切换。
      </p>
      <MpTabBar aria-label="应用导航" value={active} onValueChange={setActive} beforeChange={beforeChange}>
        <MpTabBar.Item label="首页" />
        <MpTabBar.Item label="慢速" />
        <MpTabBar.Item label="快速" />
        <MpTabBar.Item label="拒绝" />
        <MpTabBar.Item label="异常" />
      </MpTabBar>
      <p aria-live="polite">当前选中：{active}</p>
    </>
  );
}
