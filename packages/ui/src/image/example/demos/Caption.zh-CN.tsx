export default function Caption() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="caption"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          <span>标题与描述</span>
        </h4>
        <MpSpace size={24} wrap>
          <MpImage
            width="200"
            src="https://maple.show/vue/cat.jpg"
            title="一只猫"
            description="页脚在图片内侧"
            alt="猫"
          />
          <MpImage
            width="200"
            src="https://maple.show/vue/cat2.jpg"
            title="一只猫"
            description="页脚在图片外侧"
            footerPosition="outer"
            alt="猫"
          />
        </MpSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="extra"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>
          <span>底部额外内容</span>
        </h4>
        <MpSpace size={24} wrap>
          <MpImage
            width="200"
            src="https://maple.show/vue/cat.jpg"
            title="一只猫"
            description="内侧额外内容"
            alt="猫"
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
            title="一只猫"
            description="外侧额外内容"
            footerPosition="outer"
            alt="猫"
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
