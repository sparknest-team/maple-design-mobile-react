import { useEffect, useRef, useState } from "react";
import Message from "@maple-design/ui-react/message";

export default function SplitButtonAsyncAction() {
  const [completed, setCompleted] = useState(0);
  const [publishing, setPublishing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function publish() {
    if (timer.current !== undefined) return;
    setPublishing(true);
    timer.current = setTimeout(() => {
      timer.current = undefined;
      setCompleted(count => count + 1);
      setPublishing(false);
      Message.info("发布成功");
    }, 800);
  }

  return (
    <MpSpace direction="column" align="flex-start">
      <MpSplitButton
        buttonProps={{ loading: publishing }}
        onClick={publish}
        onSelect={(_value, option) => Message.info(String(option.label))}
        content={
          <>
            <MpMenuOption label="保存草稿" value="draft" />
            <MpMenuOption label="保存并发布" value="publish" />
            <MpMenuOption label="暂无权限" value="restricted" disabled />
          </>
        }
      >
        发布
      </MpSplitButton>
      <span aria-live="polite">完成次数: {completed}</span>
    </MpSpace>
  );
}
