export default function StatisticTimer() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic title="倒计时">
        <MpCountdown time={2 * 60 * 60 * 1000} />
      </MpStatistic>
      <MpStatistic title="活动倒计时">
        <MpCountdown
          time={4 * 24 * 60 * 60 * 1000}
          format="DD 天 HH 时 mm 分 ss 秒"
        />
      </MpStatistic>
    </MpSpace>
  );
}
