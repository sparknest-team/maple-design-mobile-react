export default function Reviewers() {
  return (
    <section>
      <MpAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "其他审核人" }}>
        <MpAvatar>小林</MpAvatar><MpAvatar>小周</MpAvatar><MpAvatar>小吴</MpAvatar>
      </MpAvatarGroup>
      <MpPopover title="审核状态" content="正在等待反馈。">
        <button type="button">查看状态</button>
      </MpPopover>
    </section>
  );
}
