import { useState } from "react";
const labelStyle = {
  color: "var(--mp-sys-color-content-tertiary)",
  fontSize: "var(--mp-font-size-sm)",
};
export default function AvatarDemo() {
  const [last, setLast] = useState("");
  return (
    <MpSpace align="flex-end" size={32} wrap>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar
          imageUrl="https://maple.show/vue/cat.jpg"
          alt="头像"
          triggerAriaLabel="编辑头像"
          size={56}
          onClick={() => setLast("button")}
          triggerIcon={<>+</>}
        />
        <span style={labelStyle}>
          {last === "button" ? "click · button" : 'trigger-type="button"'}
        </span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar
          imageUrl="https://maple.show/vue/cat2.jpg"
          alt="头像"
          triggerAriaLabel="更换头像"
          size={56}
          triggerType="overlay"
          onClick={() => setLast("overlay")}
          triggerIcon={<>+</>}
        />
        <span style={labelStyle}>
          {last === "overlay" ? "click · overlay" : 'trigger-type="overlay"'}
        </span>
      </MpSpace>
    </MpSpace>
  );
}
