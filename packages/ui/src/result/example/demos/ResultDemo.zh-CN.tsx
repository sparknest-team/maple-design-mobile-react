import { useState } from "react";
import { resultStatuses, type ResultStatus } from "@maple-design/ui-react/result";

const titles: Record<ResultStatus, string> = {
  "info": "信息",
  "success": "已保存",
  "warning": "警告",
  "danger": "失败",
  "question": "请确认",
  "empty": "暂无结果",
  "403": "无权访问",
  "404": "页面不存在",
  "500": "服务器错误"
};

export default function ResultPreview() {
  const [status, setStatus] = useState<ResultStatus>("success");
  return <section>
    <MpSelect
      editMode="direct"
      clearable={false}
      aria-label="结果状态"
      value={status}
      options={resultStatuses.map(value => ({ value, label: titles[value] }))}
      onValueChange={next => {
        if (typeof next === "string") setStatus(next as ResultStatus);
      }}
    />
    <MpResult status={status} title={titles[status]} imageSize={88}
      extra={<MpButton onClick={() => setStatus("success")}>显示保存成功</MpButton>}/>
  </section>;
}
