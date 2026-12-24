import { useState } from "react";

export default function EmptyDemo() {
  const [attempts, setAttempts] = useState(0);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        data-comparison-scene="extra-slot"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>操作按钮</h4>
        <MpEmpty
          description={
            attempts ? "暂无数据，已完成本地刷新。" : "暂无数据，请重新加载"
          }
          extra={
            <>
              <MpButton
                status="primary"
                onClick={() => setAttempts((count) => count + 1)}
              >
                重新加载
              </MpButton>
              <p aria-live="polite">本地刷新次数: {attempts}</p>
            </>
          }
        />
      </section>
      <section
        data-comparison-scene="custom-image"
        style={{ minWidth: 0, maxWidth: "100%" }}
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义图片和文案</h4>
        <MpSpace direction="column" size={24}>
          <MpEmpty image={<MIconAlertCircle aria-hidden="true" />}>
            暂无数据，请重新加载！
          </MpEmpty>
          <MpEmpty
            imageUrl="https://maple.show/vue/cat.jpg"
            alt="空状态图片"
            description="自定义图片和文案"
          />
        </MpSpace>
      </section>
    </div>
  );
}
