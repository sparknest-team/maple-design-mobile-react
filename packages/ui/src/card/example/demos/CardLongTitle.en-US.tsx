import { enUS } from "@maple-design/ui-react/locale";

export default function CardLongTitle() {
  const title = "Project overview, cross-team delivery schedules, and important dependencies";
  const description = "Delivery notes include milestones, dependencies, and the remaining items for this week.";
  const ellipsis = { display: "block", maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const };
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpCard headingLevel={3} style={{ maxWidth: 295 }}
        title={<MpTooltip content={title}><span tabIndex={0} style={ellipsis}>{title}</span></MpTooltip>}
        description={<MpTooltip content={description}><span tabIndex={0} style={ellipsis}>{description}</span></MpTooltip>}>
        Focus the title or description to read the full text.
      </MpCard>
    </MpLocaleProvider>
  );
}
