export default function NoticeBarTypes() {
  return (
    <div>
      <MpNoticeBar text="This is a notification." />
      <MpNoticeBar style={{ marginTop: 12 }} status="info" text="Information" />
      <MpNoticeBar style={{ marginTop: 12 }} closable text="Dismissible notification" />
      <MpNoticeBar style={{ marginTop: 12 }} scrollable text="This long announcement scrolls horizontally so you can read the entire message." />
    </div>
  );
}
