export default function AvatarBasics() {
  return (
    <MpSpace align="center" size={16} wrap>
      <MpAvatar>C</MpAvatar>
      <MpAvatar>CD</MpAvatar>
      <MpAvatar shape="square">Cedar</MpAvatar>
      <MpAvatar color="#00bebe">U</MpAvatar>
      <MpAvatar imageUrl="https://maple.show/vue/cat.jpg" alt="A cat" />
    </MpSpace>
  );
}
