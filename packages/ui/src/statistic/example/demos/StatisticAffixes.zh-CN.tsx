export default function StatisticAffixes() {
  return (
    <MpSpace direction="column" size="lg">
      <MpStatistic
        title="账户余额"
        value={125670}
        prefix="$"
        showGroupSeparator
      />
      <MpStatistic
        title="增长率"
        value={12.8}
        precision={1}
        suffix="%"
        valueStyle={{ color: "var(--mp-sys-color-status-success)" }}
        prefix={<>▲</>}
      />
      <MpStatistic
        title="跳出率"
        value={3.2}
        precision={1}
        suffix="%"
        valueStyle={{ color: "var(--mp-sys-color-status-danger)" }}
        prefix={<>▼</>}
      />
    </MpSpace>
  );
}
