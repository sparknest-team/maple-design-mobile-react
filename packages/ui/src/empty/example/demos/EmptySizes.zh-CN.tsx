export default function EmptySizes() {
  return (
    <MpSpace direction="column" size={16}>
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <MpEmpty
          key={size}
          imageSize={size}
          description={`image-size: ${size}`}
        />
      ))}
    </MpSpace>
  );
}
