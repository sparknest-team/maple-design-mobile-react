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
          <span style={labelStyle}>Circular · Adaptive</span>
        </MpSpace>
        <MpSpace direction="column" align="center" size={8}>
          <MpAvatar shape="square">{text}</MpAvatar>
          <span style={labelStyle}>Square · Adaptive</span>
        </MpSpace>
        <MpSpace direction="column" align="center" size={8}>
          <MpAvatar autoFixFontSize={false}>{text}</MpAvatar>
          <span style={labelStyle}>Disable automatic sizing</span>
        </MpSpace>
      </MpSpace>
      <MpInput
        value={text}
        onValueChange={(next) => setText(next ?? "")}
        style={{ width: "240px" }}
        placeholder="Type a longer text to see it resize"
        clearable
        aria-label="Type a longer text to see it resize"
      />
    </MpSpace>
  );
}
