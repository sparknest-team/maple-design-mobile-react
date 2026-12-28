export default function StatisticExtra() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic
        title="Revenue"
        value={9280}
        prefix="$"
        showGroupSeparator
        extra="Compared with yesterday +12.8%"
      />
      <MpStatistic
        title="New users"
        value={1280}
        showGroupSeparator
        extra={
          <>
            <span style={{ color: "var(--mp-sys-color-status-success)" }}>
              Compared with last week +8.4%
            </span>
          </>
        }
      />
    </MpSpace>
  );
}
