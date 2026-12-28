import { useState } from "react";

export default function HoverFunctionBinding() {
  const [translateY, setTranslateY] = useState("100%");

  return (
    <MpHover value={hovering => setTranslateY(hovering ? "0" : "100%")}>
      {ref => (
        <div
          ref={ref}
          style={{
            position: "relative",
            overflow: "hidden",
            cursor: "pointer",
            borderRadius: 6,
            display: "inline-block",
          }}
        >
          <MpImage
            src="https://maple.show/vue/cat.jpg"
            alt="Hover preview image"
            width={240}
            height={160}
            objectFit="cover"
            previewDisabled
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "absolute",
              inset: 0,
              transition: "all 0.3s",
              color: "var(--mp-color-white)",
              backgroundColor: "var(--mp-sys-color-action-primary)",
              fontSize: 40,
              transform: `translateY(${translateY})`,
            }}
          >
            HOVER
          </div>
        </div>
      )}
    </MpHover>
  );
}
