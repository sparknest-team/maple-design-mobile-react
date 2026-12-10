export default function AvatarHoverFeedback() {
  return (
    <MpSpace direction="column" size={24}>
      <MpSpace align="center" size={16} wrap>
        <MpAvatar hoverable>H</MpAvatar>
        <MpAvatar
          hoverable
          imageUrl="https://maple.show/vue/cat.jpg"
          alt="悬停放大"
        />
        <MpAvatar hoverable shape="square">
          方
        </MpAvatar>
      </MpSpace>
      <MpAvatarGroup>
        <MpAvatar
          hoverable
          imageUrl="https://maple.show/vue/cat.jpg"
          alt="用户一"
          bordered
        />
        <MpAvatar
          hoverable
          imageUrl="https://maple.show/vue/cat2.jpg"
          alt="用户二"
          bordered
        />
        <MpAvatar
          hoverable
          imageUrl="https://maple.show/vue/cat.jpg"
          alt="用户三"
          bordered
        />
        <MpAvatar hoverable bordered>
          +2
        </MpAvatar>
      </MpAvatarGroup>
    </MpSpace>
  );
}
