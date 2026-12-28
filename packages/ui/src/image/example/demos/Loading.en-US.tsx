import { useState } from "react";

export default function Loading() {
  const [timestamp, setTimestamp] = useState("");
  return (
    <>
      <style>
        {
          "@keyframes image-demo-loader { from { background-position:100% 50%; } to { background-position:0 50%; } }"
        }
      </style>
      <MpSpace direction="column" size={16}>
        <MpButton
          status="primary"
          size="sm"
          onClick={() => setTimestamp(String(Date.now()))}
        >
          Reload
        </MpButton>
        <MpSpace size={16} wrap>
          <MpImage
            width="160"
            height="160"
            showLoader
            src={`https://maple.show/vue/cat.jpg?reload=${timestamp}`}
            previewDisabled
            alt="Cat"
          />
          <MpImage
            width="160"
            height="160"
            src={`https://maple.show/vue/cat.jpg?reload=${timestamp}`}
            previewDisabled
            alt="Cat"
            loader={
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background:
                    "linear-gradient(-60deg, var(--mp-sys-color-fill-subtle) 25%, var(--mp-sys-color-fill-default) 40%, var(--mp-sys-color-fill-subtle) 55%)",
                  backgroundSize: "400% 100%",
                  animation:
                    "image-demo-loader 1.5s cubic-bezier(0.34, 0.69, 0.1, 1) infinite",
                }}
              />
            }
          />
          <MpImage
            width="160"
            height="160"
            src={`https://maple.show/vue/cat.jpg?reload=${timestamp}`}
            previewDisabled
            alt="Cat"
            loader={
              <MpImage
                width="100%"
                height="100%"
                objectFit="cover"
                previewDisabled
                src="https://maple.show/vue/cat2.jpg"
                alt=""
                style={{ filter: "blur(5px)" }}
              />
            }
          />
        </MpSpace>
      </MpSpace>
    </>
  );
}
