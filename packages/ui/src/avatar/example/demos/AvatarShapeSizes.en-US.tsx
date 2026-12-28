const numericSizes = [24, 32, 40, 48, 64] as const;
const imageSizes = [28, 36, 48, 64, 78];
const cssSizes = ["3rem", "2.5em", "48px"];
const labels = { 24: "A", 32: "B", 40: "C", 48: "D", 64: "E" };
const labelStyle = {
  color: "var(--mp-sys-color-content-tertiary)",
  fontSize: "var(--mp-font-size-sm)",
};
export default function AvatarShapeSizes() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Size</h4>
        <MpSpace direction="column" size={20}>
          <MpSpace align="flex-end" size={16} wrap>
            {numericSizes.map((size) => (
              <MpSpace key={size} direction="column" align="center" size={8}>
                <MpAvatar size={size}>{labels[size]}</MpAvatar>
                <span style={labelStyle}>{size}px</span>
              </MpSpace>
            ))}
          </MpSpace>
          <MpSpace align="flex-end" size={16} wrap>
            {imageSizes.map((size) => (
              <MpSpace key={size} direction="column" align="center" size={8}>
                <MpAvatar
                  imageUrl="https://maple.show/vue/cat.jpg"
                  alt={`${size}px`}
                  size={size}
                />
                <span style={labelStyle}>{size}px</span>
              </MpSpace>
            ))}
          </MpSpace>
          <MpSpace align="flex-end" size={16} wrap>
            {cssSizes.map((size) => (
              <MpSpace key={size} direction="column" align="center" size={8}>
                <MpAvatar size={size}>Aa</MpAvatar>
                <span style={labelStyle}>{size}</span>
              </MpSpace>
            ))}
          </MpSpace>
        </MpSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="shape"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Shape</h4>
        <MpSpace align="flex-end" size={16} wrap>
          <MpSpace direction="column" align="center" size={8}>
            <MpAvatar>Circle</MpAvatar>
            <span style={labelStyle}>circle</span>
          </MpSpace>
          <MpSpace direction="column" align="center" size={8}>
            <MpAvatar shape="square">square</MpAvatar>
            <span style={labelStyle}>square</span>
          </MpSpace>
          <MpSpace direction="column" align="center" size={8}>
            <MpAvatar
              imageUrl="https://maple.show/vue/cat.jpg"
              alt="Circular image"
            />
            <span style={labelStyle}>circle · image</span>
          </MpSpace>
          <MpSpace direction="column" align="center" size={8}>
            <MpAvatar
              imageUrl="https://maple.show/vue/cat.jpg"
              alt="Square image"
              shape="square"
            />
            <span style={labelStyle}>square · image</span>
          </MpSpace>
        </MpSpace>
      </section>
    </div>
  );
}
