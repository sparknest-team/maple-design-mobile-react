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
      Message.info("Published");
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
            <MpMenuOption label="Save draft" value="draft" />
            <MpMenuOption label="Save and publish" value="publish" />
            <MpMenuOption label="Unavailable" value="restricted" disabled />
          </>
        }
      >
        Publish
      </MpSplitButton>
      <span aria-live="polite">Completed: {completed}</span>
    </MpSpace>
  );
}
