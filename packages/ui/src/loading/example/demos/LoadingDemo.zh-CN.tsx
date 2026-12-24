import { useState } from "react";

export default function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <>
      <MpButton style={{ marginBottom: 8 }} onClick={() => setLoading((value) => !value)}>
        {loading ? "关闭" : "打开"}
      </MpButton>
      <MpLoading tip="LOADING" loading={loading}>
        <MpCard
          title="介绍"
          description="Maple 是一个基于 React 开发的 Material 风格移动端组件库，支持 React 生态，由社区的开发者共同开发和维护。"
        />
      </MpLoading>
    </>
  );
}
