export default function LinkDecorativeIcons() {
  return (
    <MpSpace size="sm">
      <MpLink icon>默认图标</MpLink>
      <MpLink icon={<MIconEdit />}>自定义图标</MpLink>
    </MpSpace>
  );
}
