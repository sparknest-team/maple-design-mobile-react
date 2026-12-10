import Message from "@maple-design/ui-react/message";

export default function SplitButtonCustomIcon() {
  return (
    <MpSplitButton
      onClick={() => Message.info("发布成功")}
      onSelect={(_value, option) => Message.info(String(option.label))}
      icon={open => (
        <MIconMenuDown
          style={{
            transform: open ? "rotate(180deg)" : undefined,
            transition: "transform 0.2s",
          }}
        />
      )}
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
  );
}
