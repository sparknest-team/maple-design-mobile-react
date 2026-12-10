import { useState } from "react";

const beforeWait = () => new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 800));

export default function TabBarLoading() {
  const [loading, setLoading] = useState(false);
  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={16}>
      <MpForm layout="vertical">
        <MpFormItem label="加载中">
          <MpSwitch
            aria-label="加载中"
            editMode="direct"
            value={loading}
            onValueChange={(v) => setLoading(v === true)}
          />
        </MpFormItem>
      </MpForm>
      <MpTabBar beforeChange={beforeWait} loading={loading}>
        <MpTabBar.Item label="首页" name="home" />
        <MpTabBar.Item label="消息" name="messages" />
      </MpTabBar>
      <p>通过开关显式控制加载状态。关闭手动加载后切换标签，观察守卫等待期间的加载反馈。</p>
    </MpSpace>
  );
}
