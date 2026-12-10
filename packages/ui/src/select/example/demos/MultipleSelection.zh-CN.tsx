const activities = ["吃饭", "睡觉", "打游戏", "写代码"];

export default function MultipleSelection() {
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect clearable multiple variant="outline" aria-label="多选" placeholder="多选" options={activities} />
      <MpSelect clearable multiple showTags variant="outline" aria-label="标签风格的多选" placeholder="标签风格的多选" options={activities} />
    </MpSpace>
  );
}
