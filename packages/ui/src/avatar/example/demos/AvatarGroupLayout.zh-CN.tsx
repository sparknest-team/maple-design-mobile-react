const labelStyle = {
  color: "var(--mp-sys-color-content-tertiary)",
  fontSize: "var(--mp-font-size-sm)",
};
export default function AvatarGroupLayout() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="group"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>头像组</h4>
        <MpSpace direction="column" size={24}>
          <MpSpace direction="column" size={8}>
            <span style={labelStyle}>默认叠层</span>
            <MpAvatarGroup>
              <MpAvatar
                imageUrl="https://maple.show/vue/cat.jpg"
                alt="用户一"
                bordered
              />
              <MpAvatar
                imageUrl="https://maple.show/vue/cat2.jpg"
                alt="用户二"
                bordered
              />
              <MpAvatar
                imageUrl="https://maple.show/vue/cat.jpg"
                alt="用户三"
                bordered
              />
              <MpAvatar bordered>+2</MpAvatar>
            </MpAvatarGroup>
          </MpSpace>
          <MpSpace direction="column" size={8}>
            <span style={labelStyle}>max-count + max-style</span>
            <MpAvatarGroup
              maxCount={3}
              size={48}
              maxStyle={{
                backgroundColor: "#1d2129",
                color: "#fff",
              }}
            >
              <MpAvatar
                imageUrl="https://maple.show/vue/cat.jpg"
                alt="用户一"
              />
              <MpAvatar
                imageUrl="https://maple.show/vue/cat2.jpg"
                alt="用户二"
              />
              <MpAvatar color="#00bebe">A</MpAvatar>
              <MpAvatar color="#f59e0b">B</MpAvatar>
              <MpAvatar color="#ef4444">C</MpAvatar>
            </MpAvatarGroup>
          </MpSpace>
          <MpSpace direction="column" size={8}>
            <span style={labelStyle}>z-index-ascend</span>
            <MpAvatarGroup zIndexAscend>
              <MpAvatar
                imageUrl="https://maple.show/vue/cat.jpg"
                alt="用户一"
              />
              <MpAvatar
                imageUrl="https://maple.show/vue/cat2.jpg"
                alt="用户二"
              />
              <MpAvatar color="#7b61ff">CD</MpAvatar>
            </MpAvatarGroup>
          </MpSpace>
          <MpSpace direction="column" size={8}>
            <span style={labelStyle}>shape="square" · offset="-16"</span>
            <MpAvatarGroup shape="square" offset={-16} size={40}>
              <MpAvatar
                imageUrl="https://maple.show/vue/cat.jpg"
                alt="用户一"
              />
              <MpAvatar
                imageUrl="https://maple.show/vue/cat2.jpg"
                alt="用户二"
              />
              <MpAvatar color="#00bebe">A</MpAvatar>
              <MpAvatar color="#7b61ff">B</MpAvatar>
            </MpAvatarGroup>
          </MpSpace>
        </MpSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="group-vertical"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>纵向头像组</h4>
        <MpSpace align="flex-end" size={32} wrap>
          <MpSpace direction="column" size={8}>
            <span style={labelStyle}>offset = -12</span>
            <MpAvatarGroup vertical offset={-12}>
              <MpAvatar
                imageUrl="https://maple.show/vue/cat.jpg"
                alt="用户一"
                bordered
              />
              <MpAvatar
                imageUrl="https://maple.show/vue/cat2.jpg"
                alt="用户二"
                bordered
              />
              <MpAvatar
                imageUrl="https://maple.show/vue/cat.jpg"
                alt="用户三"
                bordered
              />
              <MpAvatar bordered>+2</MpAvatar>
            </MpAvatarGroup>
          </MpSpace>
          <MpSpace direction="column" size={8}>
            <span style={labelStyle}>offset = -20</span>
            <MpAvatarGroup vertical offset={-20} size={48}>
              <MpAvatar
                imageUrl="https://maple.show/vue/cat.jpg"
                alt="用户一"
                bordered
              />
              <MpAvatar
                imageUrl="https://maple.show/vue/cat2.jpg"
                alt="用户二"
                bordered
              />
              <MpAvatar color="#00bebe">A</MpAvatar>
            </MpAvatarGroup>
          </MpSpace>
        </MpSpace>
      </section>
    </div>
  );
}
