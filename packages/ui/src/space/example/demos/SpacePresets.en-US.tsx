export default function SpacePresets() {
  return (
    <>
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <MpSpace key={size} size={size} wrap>
          <span>{size}</span>
          <span>Item 1</span>
          <span>Item 2</span>
        </MpSpace>
      ))}
    </>
  );
}
