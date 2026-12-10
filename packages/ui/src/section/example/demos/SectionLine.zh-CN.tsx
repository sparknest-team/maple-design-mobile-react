import { useState } from "react";

export default function SectionLine() {
  const [expanded, setExpanded] = useState(false);

  return (
    <MpSection
      title="发布记录"
      extra={
        <MpButton aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
          {expanded ? "只看最新" : "查看全部"}
        </MpButton>
      }
    >
      <ul>
        <li>v1.2 · 新增项目导出</li>
        {expanded && <li>v1.1 · 新增成员管理</li>}
      </ul>
    </MpSection>
  );
}
