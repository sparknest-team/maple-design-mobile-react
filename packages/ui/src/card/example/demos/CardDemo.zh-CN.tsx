import { useState } from "react";

export default function CardFloatingDemo() {
  const [floating, setFloating] = useState(false);
  return (
    <MpCard
      floating={floating}
      onFloatingChange={setFloating}
      title="项目概览"
      floatingDuration={250}
      footer={
        <MpButton status="primary" onClick={() => setFloating(true)}>
          展开
        </MpButton>
      }
      floatingContent={<p style={{ padding: 16 }}>展开后的项目详情。</p>}
      closeButton={
        <MpButton
          aria-label="关闭展开的卡片"
          onClick={(event) => {
            event.stopPropagation();
            setFloating(false);
          }}
        >
          关闭
        </MpButton>
      }
    >
      摘要内容
    </MpCard>
  );
}
