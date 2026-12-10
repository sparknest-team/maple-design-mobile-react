export default function LinkDecorativeIcons() {
  return (
    <MpSpace size="sm">
      <MpLink icon>Default icon</MpLink>
      <MpLink icon={<MIconEdit />}>Custom icon</MpLink>
    </MpSpace>
  );
}
