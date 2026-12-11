export default function Reviewers() {
  return (
    <section>
      <MpAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "More reviewers" }}>
        <MpAvatar>Ada</MpAvatar><MpAvatar>Kai</MpAvatar><MpAvatar>Jo</MpAvatar>
      </MpAvatarGroup>
      <MpPopover title="Review status" content="Waiting for feedback.">
        <button type="button">View status</button>
      </MpPopover>
    </section>
  );
}
