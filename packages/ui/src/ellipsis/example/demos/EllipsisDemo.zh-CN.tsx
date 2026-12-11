export default function EllipsisDemo() {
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
        lineClamp={2}
        expandTrigger="click"
        tooltip={false}
      >
        这是一段较长的说明文字，用于展示有限宽度内的省略效果。点击或使用键盘可以展开查看完整内容，再次操作可以收起。容器宽度改变时，文本会根据新的空间重新排版。
      </MpEllipsis>
      <p style={{ margin: 0 }}>
        点击文本，或聚焦后按 Enter / Space 展开与收起。
      </p>
    </div>
  );
}
