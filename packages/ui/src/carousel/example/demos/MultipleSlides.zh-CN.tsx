import { useState } from "react";

export default function MultipleSlides() {
  const [current, setCurrent] = useState(0);
  const [proposal, setProposal] = useState(0);
  const [accept, setAccept] = useState(true);
  const [loop, setLoop] = useState(true);
  const [changes, setChanges] = useState(0);

  function update(index: number) {
    setProposal(index);
    if (accept) setCurrent(index);
  }

  return (
    <section>
      <MpSpace wrap>
        <MpCheckbox checked={accept} onChange={value => setAccept(value === true)} editMode="direct">接受切换</MpCheckbox>
        <MpCheckbox checked={loop} onChange={value => setLoop(value === true)} editMode="direct">循环</MpCheckbox>
      </MpSpace>
      <p role="status">当前索引：{current} · 请求索引：{proposal} · 切换次数：{changes}</p>
      <MpCarousel
        aria-label="多图同屏"
        value={current}
        draggable
        keyboard
        slidesPerView={2.5}
        spaceBetween={10}
        loop={loop}
        onChange={next => {
          update(next);
          setChanges(count => count + 1);
        }}
        style={{ height: 160 }}
      >
        {[1, 2, 3, 4, 5, 6].map(page => (
          <MpCarousel.Item key={page}>
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#4a90d9",
                color: "#fff",
                fontSize: 24,
                fontWeight: "bold",
              }}
            >
              {page}
            </div>
          </MpCarousel.Item>
        ))}
      </MpCarousel>
    </section>
  );
}
