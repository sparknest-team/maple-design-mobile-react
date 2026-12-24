const placements = [
  "bottom-start",
  "bottom",
  "bottom-end",
  "top-start",
  "top",
  "top-end",
] as const;

export default function PlaceFileMenu() {
  return (
    <MpSpace wrap>
      {placements.map(placement => (
        <MpMenu
          key={placement}
          placement={placement}
          content={
            <>
              <MpMenuOption label="Option 1" />
              <MpMenuOption label="Option 2" />
              <MpMenuOption label="Option 3" />
            </>
          }
        >
          <MpButton>{placement}</MpButton>
        </MpMenu>
      ))}
    </MpSpace>
  );
}
