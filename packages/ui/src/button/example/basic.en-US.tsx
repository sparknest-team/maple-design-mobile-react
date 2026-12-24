const statuses = [
  "default",
  "primary",
  "secondary",
  "tertiary",
  "info",
  "success",
  "warning",
  "danger",
] as const;

export default function ButtonExample() {
  return (
    <MpSpace wrap size="12px">
      {statuses.map((status) => (
        <MpButton key={status} status={status}>
          {status}
        </MpButton>
      ))}
    </MpSpace>
  );
}
