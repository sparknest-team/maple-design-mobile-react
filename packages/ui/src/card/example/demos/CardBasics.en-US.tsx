export default function CardBasics() {
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpCard title="Project overview" description="Keep the team informed." />
      <MpCard
        title="Project overview"
        subtitle="Updated today"
        description="Keep the team informed."
        topDivider
        bottomDivider
        titleAction={<MpButton size="sm">More</MpButton>}
        footer={<MpButton status="primary">View details</MpButton>}
      >
        Release checklist and project updates.
      </MpCard>
    </MpSpace>
  );
}
