import { useState } from "react";

export default function SwipeCellLoading() {
  const [loading, setLoading] = useState(false);
  function beforeWait() {
    return new Promise<boolean>(resolve => setTimeout(() => resolve(true), 800));
  }
  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <MpForm layout="vertical">
        <MpForm.Item label="加载状态">
          <MpSwitch aria-label="加载状态" value={loading} onChange={value => setLoading(value === true)} />
        </MpForm.Item>
      </MpForm>
      <MpSwipeCell style={{ minWidth: "min(132px, 100%)" }} beforeClose={beforeWait} loading={loading} rightWidth={80} right={<MpButton>删除</MpButton>}>
        <p>向左滑动</p>
      </MpSwipeCell>
      <p>通过开关设置加载状态。关闭手动加载后，收起单元格，观察关闭守卫等待期间的加载反馈。</p>
    </MpSpace>
  );
}
