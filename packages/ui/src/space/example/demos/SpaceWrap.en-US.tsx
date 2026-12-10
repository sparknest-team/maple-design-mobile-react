export default function SpaceWrap() {
  return (
    <MpSpace wrap size={[8, 6]}>
      {Array.from({ length: 8 }, (_, index) => (
        <MpButton key={index}>Item {index + 1}</MpButton>
      ))}
    </MpSpace>
  );
}
