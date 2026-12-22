import { useState } from "react";
import type { CardDirection } from "@maple-design/ui-react/card";
import { zhCN } from "@maple-design/ui-react/locale";

const profile = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#dcebf5"/><g fill="#395979"><circle cx="24" cy="17" r="8"/><ellipse cx="24" cy="44" rx="16" ry="15"/></g></svg>'
);

export default function CardCoverLayout() {
  const [direction, setDirection] = useState<CardDirection>("column");
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="封面排列"
          value={direction}
          options={[
            { label: "纵向", value: "column" },
            { label: "横向", value: "row" },
            { label: "反向横排", value: "row-reverse" },
          ]}
          onValueChange={next => {
            if (next === "column" || next === "row" || next === "row-reverse") setDirection(next);
          }}
        />
        <MpCard direction={direction} title="摄影师档案" imageSrc={profile}
          imageWidth={direction === "column" ? "100%" : 96} imageHeight={112} imageFit="cover"
          imageAlt="人物头像示意" style={{ marginBlockStart: 8 }}>
          图像与正文随排列方向调整位置。
        </MpCard>
        <MpCard title="自定义封面" cover={<div style={{ height: 36, background: "linear-gradient(105deg, #172f58, #629cb6)" }} />}
          style={{ marginBlockStart: 8 }} />
      </section>
    </MpLocaleProvider>
  );
}
