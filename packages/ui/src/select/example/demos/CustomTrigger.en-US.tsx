export default function CustomTrigger() {
  return <MpSelect editMode="direct" aria-label="Delivery stop" options={["Harbor", "Pier", "Hill"]}
    renderTrigger={({buttonProps, text, open}) => <button {...buttonProps}>
      {text || "Choose a stop"} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
    </button>}/>;
}
