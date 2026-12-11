import { useState } from "react";
export default function EllipsisControlled() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <MpButton onClick={() => setExpanded((current) => !current)}>
        外部切换: {String(expanded)}
      </MpButton>
      <MpEllipsis
        expand={expanded}
        onExpandChange={setExpanded}
        style={{ width: 240, maxWidth: "100%" }}
        lineClamp={2}
        expandTrigger="click"
        tooltip={false}
      >
        这是一段较长的说明文字，用于展示有限宽度内的省略效果。点击或使用键盘可以展开查看完整内容，再次操作可以收起。容器宽度改变时，文本会根据新的空间重新排版。
      </MpEllipsis>
    </div>
  );
}
