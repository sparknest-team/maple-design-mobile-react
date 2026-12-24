import type { CSSProperties } from "react";

const title = "项目进度总览：本季度各团队的交付计划与关键里程碑";
const description = "查看各团队的交付时间、任务依赖，以及下个阶段需要关注的里程碑。";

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
      点按标题或说明，即可查看全文。
    </MpCard>
  );
}
