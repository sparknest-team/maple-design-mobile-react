export default function StatisticTimer() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic title="Countdown">
        <MpCountdown time={2 * 60 * 60 * 1000} />
      </MpStatistic>
      <MpStatistic title="Event countdown">
        <MpCountdown
          time={4 * 24 * 60 * 60 * 1000}
          format="DD days HH hours mm minutes ss seconds"
        />
      </MpStatistic>
    </MpSpace>
  );
}
