import { alertIcons } from "../alert/icons";

export function MessageIcon({ name }: { name: keyof typeof alertIcons | "loading" }) {
  if (name !== "loading") return alertIcons[name];
  return <svg className="mp-svg-icon mp-svg-icon--spin mp-message-spinner" style={{ width: "1em", height: "1em", flexShrink: 0 }}
    fill="none" stroke="currentColor" viewBox="0 0 48 48" strokeWidth="4"
    strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true" focusable="false" role="img">
    <path d="M42 24c0 9.941-8.059 18-18 18S6 33.941 6 24 14.059 6 24 6" />
  </svg>;
}
