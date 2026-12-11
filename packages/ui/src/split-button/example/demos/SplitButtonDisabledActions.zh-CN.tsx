import Message from "@maple-design/ui-react/message";

export default function SplitButtonDisabledActions() {
  const publish = () => Message.info("发布成功");
  const handleSelect = (_value: unknown, option: { label?: unknown }) => Message.info(String(option.label));
  const menu = (
    <>
      <MpMenuOption label="保存草稿" value="draft" />
      <MpMenuOption label="保存并发布" value="publish" />
      <MpMenuOption label="暂无权限" value="restricted" disabled />
    </>
  );

  return (
    <MpSpace wrap>
      <MpSplitButton
        disabled
        buttonProps={{ disabled: false }}
        triggerButtonProps={{ disabled: false }}
        onClick={publish}
        onSelect={handleSelect}
        content={menu}
      >
        整体禁用
      </MpSplitButton>
      <MpSplitButton buttonProps={{ disabled: true }} onClick={publish} onSelect={handleSelect} content={menu}>
        仅禁用主按钮
      </MpSplitButton>
      <MpSplitButton triggerButtonProps={{ disabled: true }} onClick={publish} onSelect={handleSelect} content={menu}>
        仅禁用菜单按钮
      </MpSplitButton>
    </MpSpace>
  );
}
