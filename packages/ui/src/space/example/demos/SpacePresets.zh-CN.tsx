export default function SpacePresets() {
  return (
    <>
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <MpSpace key={size} size={size} wrap>
          <span>{size}</span>
          <span>项目 1</span>
          <span>项目 2</span>
        </MpSpace>
      ))}
    </>
  );
}
