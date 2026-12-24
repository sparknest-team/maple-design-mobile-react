import type { CSSProperties } from "react";

const title = "Project overview with a long title that does not fit on one line";
const description = "Review the delivery schedule, dependencies and upcoming milestones for each team.";

const buttonStyle: CSSProperties = {
  width: "100%",
  minWidth: 0,
  height: "auto",
  minHeight: 0,
  padding: 0,
  color: "inherit",
  font: "inherit",
  justifyContent: "flex-start",
  textAlign: "start",
};

const ellipsisStyle: CSSProperties = {
  display: "block",
  width: "100%",
  minWidth: 0,
  overflow: "hidden",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis",
};

export default function CardLongTitle() {
  return (
    <MpCard
      style={{ width: "100%", maxWidth: 280 }}
      title={
        <MpTooltip content={title} trigger="click">
          <MpButton variant="text" style={buttonStyle}>
            <span style={ellipsisStyle}>{title}</span>
          </MpButton>
        </MpTooltip>
      }
      description={
        <MpTooltip content={description} trigger="click">
          <MpButton variant="text" style={buttonStyle}>
            <span style={ellipsisStyle}>{description}</span>
          </MpButton>
        </MpTooltip>
      }
    >
      Tap the title or description to read the full text.
    </MpCard>
  );
}
