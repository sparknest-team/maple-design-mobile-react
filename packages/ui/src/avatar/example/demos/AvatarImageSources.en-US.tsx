import type { CSSProperties } from "react";

const labelStyle = {
  color: "var(--mp-sys-color-content-tertiary)",
  fontSize: "var(--mp-font-size-sm)",
};

const customImageAvatarStyle = {
  "--mp-avatar-text-padding-inline": "0px",
  overflow: "hidden",
} as CSSProperties;

export default function AvatarImageSources() {
  return (
    <MpSpace align="center" size={16} wrap>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar imageUrl="https://maple.show/vue/cat.jpg" alt="A cat" />
        <span style={labelStyle}>image-url</span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar
          imageUrl="https://maple.show/vue/cat2.jpg"
          alt="A cat"
          size={48}
          shape="square"
        />
        <span style={labelStyle}>Square image</span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar
          size={48}
          autoFixFontSize={false}
          style={customImageAvatarStyle}
        >
          <MpImage
            src="https://maple.show/vue/cat.jpg"
            alt="Default slot image"
            width={48}
            height={48}
            radius="50%"
            objectFit="cover"
            previewDisabled
          />
        </MpAvatar>
        <span style={labelStyle}>Custom content image</span>
      </MpSpace>
    </MpSpace>
  );
}
