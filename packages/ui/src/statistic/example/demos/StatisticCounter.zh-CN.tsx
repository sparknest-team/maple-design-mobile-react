export default function StatisticCounter() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic title="活跃用户">
        <MpCountTo from={0} to={125670} duration={2000} />
      </MpStatistic>
      <MpStatistic title="转化率" suffix="%">
        <MpCountTo from={0} to={36.8} duration={2000} precision={1} />
      </MpStatistic>
    </MpSpace>
  );
}
