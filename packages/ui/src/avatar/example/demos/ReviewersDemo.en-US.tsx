export default function Reviewers() {
  return (
    <section>
      <MpAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "More reviewers" }}>
        <MpAvatar>Ada</MpAvatar><MpAvatar>Kai</MpAvatar><MpAvatar>Jo</MpAvatar>
      </MpAvatarGroup>
      <MpPopover title="Review status" content="Waiting for feedback.">
        <MpButton size="sm">View status</MpButton>
      </MpPopover>
    </section>
  );
}
