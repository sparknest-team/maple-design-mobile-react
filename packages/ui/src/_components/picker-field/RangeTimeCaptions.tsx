interface RangeTimeCaptionsProps {
  labels: readonly string[];
  values: readonly string[];
  active: number;
}

export function RangeTimeCaptions({ labels, values, active }: RangeTimeCaptionsProps) {
  return <dl className="mp-time-range-picker__captions">
    {labels.map((label, index) => <div key={index} aria-current={index === active || undefined}>
      <dt>{label}</dt>
      <dd>{values[index] || "—"}</dd>
    </div>)}
  </dl>;
}
