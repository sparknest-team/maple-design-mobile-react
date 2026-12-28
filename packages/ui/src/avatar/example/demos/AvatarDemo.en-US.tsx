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
          alt="Avatar"
          triggerAriaLabel="Edit avatar"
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
          alt="Avatar"
          triggerAriaLabel="Change avatar"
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
