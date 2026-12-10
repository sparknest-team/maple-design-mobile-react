export default function EllipsisTooltip() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <MpEllipsis
        style={{ width: 240, maxWidth: "100%" }}
        tooltip={{
          status: "primary",
          trigger: ["hover", "focus", "click"],
          content: "独立的提示内容，不会重复拼接正文",
        }}
      >
        这是一段较长的说明文字，用于展示有限宽度内的省略效果。点击或使用键盘可以展开查看完整内容，再次操作可以收起。容器宽度改变时，文本会根据新的空间重新排版。
      </MpEllipsis>
    </div>
  );
}
