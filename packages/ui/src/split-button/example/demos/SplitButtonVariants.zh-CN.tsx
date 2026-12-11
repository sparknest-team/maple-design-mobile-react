import Message from "@maple-design/ui-react/message";

const variants = ["default", "outline", "tonal", "text"] as const;

export default function SplitButtonVariants() {
  return (
    <MpSpace wrap>
      {variants.map(variant => (
        <MpSplitButton
          key={variant}
          variant={variant}
          onClick={() => Message.info("发布成功")}
          onSelect={(_value, option) => Message.info(String(option.label))}
          content={
            <>
              <MpMenuOption label="保存草稿" value="draft" />
              <MpMenuOption label="保存并发布" value="publish" />
              <MpMenuOption label="暂无权限" value="restricted" disabled />
            </>
          }
        >
          {variant}
        </MpSplitButton>
      ))}
    </MpSpace>
  );
}
