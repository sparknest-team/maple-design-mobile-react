const activities = ["Eat", "Sleep", "Game", "Write code"];

export default function MultipleSelection() {
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect clearable multiple variant="outline" aria-label="Multiple selection" placeholder="Multiple selection" options={activities} />
      <MpSelect clearable multiple showTags variant="outline" aria-label="Tag-style multiple selection" placeholder="Tag-style multiple selection" options={activities} />
    </MpSpace>
  );
}
