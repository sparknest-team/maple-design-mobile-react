import { IconLoading } from "@maple-design/icons-react/icon-loading";
import { IconCheckCircleFill } from "@maple-design/icons-react/icon-check-circle-fill";
import { IconExclamationCircleFill } from "@maple-design/icons-react/icon-exclamation-circle-fill";
import { IconCloseCircleFill } from "@maple-design/icons-react/icon-close-circle-fill";
import type { FieldState } from "../form/context";

const feedbackIcons = {
  validating: IconLoading,
  success: IconCheckCircleFill,
  warning: IconExclamationCircleFill,
  danger: IconCloseCircleFill,
};

export function InputFeedback({ status }: { status: FieldState["feedbackStatus"] }) {
  const Icon = status && feedbackIcons[status];
  if (!Icon) return null;
  return <span className={"mp-input-feedback mp-input-feedback--status-" + status + " mp-input-feedback--" + status} aria-hidden="true"><Icon /></span>;
}
