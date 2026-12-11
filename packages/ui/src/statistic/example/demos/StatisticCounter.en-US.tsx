export default function StatisticCounter() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic title="Active users">
        <MpCountTo from={0} to={125670} duration={2000} />
      </MpStatistic>
      <MpStatistic title="Conversion rate" suffix="%">
        <MpCountTo from={0} to={36.8} duration={2000} precision={1} />
      </MpStatistic>
    </MpSpace>
  );
}
