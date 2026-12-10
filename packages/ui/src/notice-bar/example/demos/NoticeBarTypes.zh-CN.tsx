export default function NoticeBarTypes() {
  return (
    <div>
      <MpNoticeBar text="这是一条通知信息" />
      <MpNoticeBar style={{ marginTop: 12 }} type="info" text="信息提示" />
      <MpNoticeBar style={{ marginTop: 12 }} mode="closeable" text="可关闭通知" />
      <MpNoticeBar style={{ marginTop: 12 }} scrollable text="这是一条很长很长的通知，将会横向滚动播放。" />
    </div>
  );
}
