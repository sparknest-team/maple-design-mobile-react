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

export default function BadgeColors() {
  return (
    <MpSpace direction="column">
      <MpSpace wrap>
        {statuses.map((status) => (
          <MpBadge
            key={status}
            status={status}
            mode="inline"
            description={status}
            content={1}
          />
        ))}
      </MpSpace>
      <MpSpace wrap>
        {statuses.map((status) => (
          <MpBadge key={status} status={status} content={status} />
        ))}
      </MpSpace>
      <MpSpace wrap>
        {statuses.map((status) => (
          <MpBadge
            key={status}
            variant="tonal"
            status={status}
            content={status}
          />
        ))}
      </MpSpace>
      <MpSpace wrap>
        <MpBadge color="#7816ff" textColor="#ffffff" content="Purple" />
        <MpBadge color="#005f73" textColor="#ffffff" content="Teal" />
      </MpSpace>
    </MpSpace>
  );
}
