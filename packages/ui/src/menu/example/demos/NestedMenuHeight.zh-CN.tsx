const longOptions = Array.from({ length: 8 }, (_, index) => `Option ${index + 1}`);

export default function NestedMenuHeight() {
  return (
    <MpSpace wrap>
      <MpMenu
        popupMaxHeight={120}
        content={
          <>
            {longOptions.map(item => (
              <MpMenuOption key={item} label={item} />
            ))}
          </>
        }
      >
        <MpButton>限制为 120px</MpButton>
      </MpMenu>

      <MpMenu
        popupMaxHeight={false}
        content={
          <>
            {longOptions.map(item => (
              <MpMenuOption key={item} label={item} />
            ))}
          </>
        }
      >
        <MpButton>不限制高度</MpButton>
      </MpMenu>
    </MpSpace>
  );
}
