import { useState } from "react";

const beforeWait = () => new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 800));

export default function TabBarLoading() {
  const [loading, setLoading] = useState(false);
  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={16}>
      <MpForm layout="vertical">
        <MpFormItem label="Loading">
          <MpSwitch
            aria-label="Loading"
            editMode="direct"
            value={loading}
            onValueChange={(v) => setLoading(v === true)}
          />
        </MpFormItem>
      </MpForm>
      <MpTabBar beforeChange={beforeWait} loading={loading}>
        <MpTabBar.Item label="Home" name="home" />
        <MpTabBar.Item label="Messages" name="messages" />
      </MpTabBar>
      <p>
        Control the loading indicator with the switch. Turn off manual loading and change tabs to see the
        pending state while the guard runs.
      </p>
    </MpSpace>
  );
}
