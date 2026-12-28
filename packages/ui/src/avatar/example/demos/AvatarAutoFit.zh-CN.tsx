import { useState } from "react";
const labelStyle = {
  color: "var(--mp-sys-color-content-tertiary)",
  fontSize: "var(--mp-font-size-sm)",
};
export default function AvatarAutoFit() {
  const [text, setText] = useState("Cedar");
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace align="center" size={16} wrap>
        <MpSpace direction="column" align="center" size={8}>
          <MpAvatar>{text}</MpAvatar>
          <span style={labelStyle}>圆形 · 自适应</span>
        </MpSpace>
        <MpSpace direction="column" align="center" size={8}>
          <MpAvatar shape="square">{text}</MpAvatar>
          <span style={labelStyle}>方形 · 自适应</span>
        </MpSpace>
        <MpSpace direction="column" align="center" size={8}>
          <MpAvatar autoFixFontSize={false}>{text}</MpAvatar>
          <span style={labelStyle}>关闭自适应</span>
        </MpSpace>
      </MpSpace>
      <MpInput
        value={text}
        onValueChange={(next) => setText(next ?? "")}
        style={{ width: "240px" }}
        placeholder="输入更长的文字看缩放"
        clearable
        aria-label="输入更长的文字看缩放"
      />
    </MpSpace>
  );
}
