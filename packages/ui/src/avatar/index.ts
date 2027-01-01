import { Avatar as AvatarBase } from "./Avatar";
import { AvatarGroup } from "./AvatarGroup";
export const Avatar = Object.assign(AvatarBase, { Group: AvatarGroup });
export { Avatar as default, AvatarGroup };
export {
  avatarShapes,
  avatarTriggerTypes,
  avatarObjectFits,
  avatarProps,
  avatarGroupProps,
  type AvatarShape,
} from "./props";
export type {
  AvatarInstance,
  AvatarProps,
} from "./Avatar";
export type { AvatarGroupProps, AvatarGroupInstance } from "./AvatarGroup";
export { Avatar as _AvatarComponent };
export { AvatarGroup as _AvatarGroupComponent };
