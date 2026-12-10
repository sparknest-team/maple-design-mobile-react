export default function SkeletonDemo() {
  return (
    <MpSkeleton
      template={
        <MpSpace block direction="column" size="lg">
          <MpSkeleton.Line rows={3} widths={["100%", "100%", "60%"]} />
          <MpSkeleton.Shape shape="circle" />
        </MpSpace>
      }
    >
      加载的数据
    </MpSkeleton>
  );
}
