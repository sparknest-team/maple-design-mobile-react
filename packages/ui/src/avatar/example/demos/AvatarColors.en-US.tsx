export default function AvatarColors() {
  return (
    <MpSpace align="center" size={16} wrap>
      <MpAvatar color="var(--mp-sys-color-status-warning)">Fire</MpAvatar>
      <MpAvatar color="var(--mp-sys-color-status-danger)">Cedar</MpAvatar>
      <MpAvatar color="#00bebe">CD</MpAvatar>
      <MpAvatar color="#7b61ff" shape="square">
        A
      </MpAvatar>
      <MpAvatar bordered>B</MpAvatar>
      <MpAvatar bordered borderColor="#00bebe" color="#e6fffb">
        C
      </MpAvatar>
    </MpSpace>
  );
}
