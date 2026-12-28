export default function StatisticAffixes() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic
        title="Account balance"
        value={125670}
        prefix="$"
        showGroupSeparator
      />
      <MpStatistic
        title="Growth rate"
        value={12.8}
        precision={1}
        suffix="%"
        valueStyle={{ color: "var(--mp-sys-color-status-success)" }}
        prefix={<>▲</>}
      />
      <MpStatistic
        title="Bounce rate"
        value={3.2}
        precision={1}
        suffix="%"
        valueStyle={{ color: "var(--mp-sys-color-status-danger)" }}
        prefix={<>▼</>}
      />
    </MpSpace>
  );
}
