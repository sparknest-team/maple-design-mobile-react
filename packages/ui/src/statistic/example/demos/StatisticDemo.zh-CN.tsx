export default function StatisticDemo() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic title="下载量" value={125670} showGroupSeparator />
      <MpStatistic title="评论数" extra="较昨日" value={40509} precision={2} />
      <MpStatistic title="活跃用户" value="1.28k" />
    </MpSpace>
  );
}
