import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const photos = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
  "https://maple.show/vue/cat3.jpg",
];

export default function ImageChange() {
  return (
    <>
      <MpCarousel aria-label="Photo carousel" style={{ height: 160 }} onChange={index => Message(String(index))}>
        {photos.map(src => (
          <MpCarousel.Item key={src}>
            <MpImage src={src} alt="" width="100%" height="100%" objectFit="cover" previewDisabled style={{ pointerEvents: "none" }} />
          </MpCarousel.Item>
        ))}
      </MpCarousel>
      <div style={{ height: 20 }} />
    </>
  );
}
