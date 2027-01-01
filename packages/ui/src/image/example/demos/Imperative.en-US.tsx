import { useRef } from "react";
import {
  previewImage,
  type ImagePreviewExpose,
} from "@maple-design/ui-react/image";
const images = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
];
export default function Imperative() {
  const handle = useRef<ImagePreviewExpose | undefined>(undefined);
  return (
    <MpSpace size={12} wrap>
      <MpButton
        status="primary"
        size="sm"
        onClick={() => previewImage(images[0])}
      >
        Preview one image
      </MpButton>
      <MpButton
        status="primary"
        size="sm"
        onClick={() => {
          handle.current = previewImage({ images, value: 0 });
        }}
      >
        Preview multiple images
      </MpButton>
      <MpButton size="sm" onClick={() => handle.current?.next()}>
        Next image
      </MpButton>
      <MpButton size="sm" onClick={() => handle.current?.close()}>
        Close
      </MpButton>
    </MpSpace>
  );
}
