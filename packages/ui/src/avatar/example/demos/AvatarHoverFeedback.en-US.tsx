export default function AvatarHoverFeedback() {
  return (
    <MpSpace direction="column" size={24}>
      <MpSpace align="center" size={16} wrap>
        <MpAvatar hoverable>H</MpAvatar>
        <MpAvatar
          hoverable
          imageUrl="https://maple.show/vue/cat.jpg"
          alt="Zoom on hover"
        />
        <MpAvatar hoverable shape="square">
          square
        </MpAvatar>
      </MpSpace>
      <MpAvatarGroup>
        <MpAvatar
          hoverable
          imageUrl="https://maple.show/vue/cat.jpg"
          alt="User one"
          bordered
        />
        <MpAvatar
          hoverable
          imageUrl="https://maple.show/vue/cat2.jpg"
          alt="User two"
          bordered
        />
        <MpAvatar
          hoverable
          imageUrl="https://maple.show/vue/cat.jpg"
          alt="User three"
          bordered
        />
        <MpAvatar hoverable bordered>
          +2
        </MpAvatar>
      </MpAvatarGroup>
    </MpSpace>
  );
}
