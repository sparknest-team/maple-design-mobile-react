export default function Caption() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="caption"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Caption</h4>
        <MpSpace size={24} wrap>
          <MpImage
            width="200"
            src="https://maple.show/vue/cat.jpg"
            title="A cat"
            description="Footer inside the image"
            alt="Cat"
          />
          <MpImage
            width="200"
            src="https://maple.show/vue/cat2.jpg"
            title="A cat"
            description="Footer outside the image"
            footerPosition="outer"
            alt="Cat"
          />
        </MpSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="extra"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Extra footer</h4>
        <MpSpace size={24} wrap>
          <MpImage
            width="200"
            src="https://maple.show/vue/cat.jpg"
            title="A cat"
            description="Extra content inside"
            alt="Cat"
            extra={
              <span
                style={{
                  padding: "2px 8px",
                  color: "#fff",
                  fontSize: 12,
                  background: "rgb(0 0 0 / 45%)",
                  borderRadius: 10,
                }}
              >
                Extra
              </span>
            }
          />
          <MpImage
            width="200"
            src="https://maple.show/vue/cat.jpg"
            title="A cat"
            description="Extra content outside"
            footerPosition="outer"
            alt="Cat"
            extra={
              <span
                style={{
                  padding: "2px 8px",
                  color: "currentColor",
                  fontSize: 12,
                  background: "var(--mp-sys-color-fill-subtle)",
                  borderRadius: 10,
                }}
              >
                Extra
              </span>
            }
          />
        </MpSpace>
      </section>
    </div>
  );
}
