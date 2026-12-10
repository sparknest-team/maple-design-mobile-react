import { useState } from "react";
export default function RateDirectionAndFocus() {
  const [score, setScore] = useState<number | null>(2.5);
  return (
    <MpSpace direction="column">
      <p>
        Tab 聚焦；方向键按半分调整；Home 清零，End
        满分。重复点击当前分数可清空。
      </p>
      <MpRate
        value={score}
        onValueChange={setScore}
        allowHalf
        clearable
        aria-label="服务评分"
      />
      <span>当前评分：{score}</span>
      <MpRate defaultValue={3} readOnly aria-label="只读评分" />
      <MpRate defaultValue={3} disabled aria-label="禁用评分" />
    </MpSpace>
  );
}
