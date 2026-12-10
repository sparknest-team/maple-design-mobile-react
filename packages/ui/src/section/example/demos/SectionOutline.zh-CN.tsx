export default function SectionOutline() {
  return (
    <MpSection
      variant="outline"
      showMarker
      headingLevel={3}
      title={<>发布记录</>}
      description={<>最近一次发布的更新内容。</>}
    >
      <p>v1.2 · 新增项目导出</p>
    </MpSection>
  );
}
