import { useState } from "react";

const photos = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
  "https://maple.show/vue/cat3.jpg",
];

export default function PhotoAutoplay() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [changes, setChanges] = useState(0);

  return (
    <section>
      <MpCheckbox checked={playing} onChange={value => setPlaying(value === true)} editMode="direct">自动播放</MpCheckbox>
      <p role="status">当前页：{current + 1}；切换次数：{changes}</p>
      <MpCarousel
        aria-label="照片轮播"
        value={current}
        autoPlay={playing ? 2000 : false}
        onFocus={() => setPlaying(false)}
        onChange={next => {
          setCurrent(next);
          setChanges(count => count + 1);
        }}
        style={{ height: 180 }}
      >
        {photos.map((src, index) => (
          <MpCarousel.Item key={src}>
            <MpImage
              src={src}
              alt={`示例图片 ${index + 1}`}
              width="100%"
              height="100%"
              objectFit="cover"
              previewDisabled
              style={{ pointerEvents: "none" }}
            />
          </MpCarousel.Item>
        ))}
      </MpCarousel>
    </section>
  );
}
