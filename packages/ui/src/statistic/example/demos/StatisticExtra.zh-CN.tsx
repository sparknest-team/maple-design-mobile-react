export default function StatisticExtra() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic
        title="营收"
        value={9280}
        prefix="$"
        showGroupSeparator
        extra="较昨日 +12.8%"
      />
      <MpStatistic
        title="新用户"
        value={1280}
        showGroupSeparator
        extra={
          <>
            <span style={{ color: "var(--mp-sys-color-status-success)" }}>
              较上周 +8.4%
            </span>
          </>
        }
      />
    </MpSpace>
  );
}
