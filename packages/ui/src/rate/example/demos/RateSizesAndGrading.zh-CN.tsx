export default function RateSizesAndGrading() {
  return (
    <MpSpace direction="column">
      <MpRate defaultValue={3} size={20} aria-label="20 像素评分" />
      <MpRate
        defaultValue={3.5}
        size="2rem"
        gap="0.5rem"
        allowHalf
        aria-label="自定义尺寸评分"
      />
      <MpRate defaultValue={4} grading aria-label="表情评分" />
      <MpRate
        defaultValue={3}
        aria-label="自定义字符评分"
        character={({ value, active }) => (
          <span>
            {active ? "♥" : "♡"}
            {value}
          </span>
        )}
      />
    </MpSpace>
  );
}
