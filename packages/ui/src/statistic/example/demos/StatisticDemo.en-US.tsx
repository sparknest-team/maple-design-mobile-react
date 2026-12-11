export default function StatisticDemo() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic title="Downloads" value={125670} showGroupSeparator />
      <MpStatistic
        title="Comment count"
        extra="Compared with yesterday"
        value={40509}
        precision={2}
      />
      <MpStatistic title="Active users" value="1.28k" />
    </MpSpace>
  );
}
