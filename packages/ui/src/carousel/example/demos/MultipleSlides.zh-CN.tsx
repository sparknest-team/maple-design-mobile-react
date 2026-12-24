import { useState } from "react";

export default function MultipleSlides() {
  const [current, setCurrent] = useState(1);
  const [proposal, setProposal] = useState(1);
  const [accept, setAccept] = useState(true);
  const [loop, setLoop] = useState(true);
  const [changes, setChanges] = useState(0);

  function update(page: number) {
    setProposal(page);
    if (accept) setCurrent(page);
  }

  return (
    <section>
      <MpSpace wrap>
        <MpCheckbox checked={accept} onChange={value => setAccept(value === true)} editMode="direct">接受切换</MpCheckbox>
        <MpCheckbox checked={loop} onChange={value => setLoop(value === true)} editMode="direct">循环</MpCheckbox>
      </MpSpace>
      <p role="status">当前页：{current} · 请求页：{proposal} · 切换次数：{changes}</p>
      <MpCarousel
        aria-label="多图同屏"
        value={current}
        onValueChange={update}
        draggable
        keyboard
        slidesPerView={2.5}
        spaceBetween={10}
        loop={loop}
        onChange={() => setChanges(count => count + 1)}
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
