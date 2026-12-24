const imageSrc = "https://maple.show/vue/cat.jpg";
const directions = ["column", "row", "row-reverse"] as const;

export default function CardCoverLayout() {
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      {directions.map((direction) => (
        <MpCard
          key={direction}
          direction={direction}
          title={direction}
          imageSrc={imageSrc}
          imageAlt="猫咪"
          imageHeight={120}
          imageWidth={direction === "column" ? "100%" : 100}
          imageFit="cover"
        >
          卡片内容
        </MpCard>
      ))}
      <MpCard
        title="自定义封面"
        cover={
          <MpImage
            src={imageSrc}
            alt="猫咪"
            width="100%"
            height={120}
            objectFit="cover"
            previewDisabled
          />
        }
      >
        自定义封面会覆盖 imageSrc 图片。
      </MpCard>
    </MpSpace>
  );
}
