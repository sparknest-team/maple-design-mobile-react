export default function CustomTrigger() {
  return <MpSelect editMode="direct" aria-label="配送站点" options={["港湾", "码头", "山丘"]}
    renderTrigger={({buttonProps, text, open}) => <button {...buttonProps}>
      {text || "选择站点"} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
    </button>}/>;
}
