import type { OptionsLoader } from "../utils/use-option-source";
import type { CascaderOption } from "./options";

export { useOptionSource } from "../utils/use-option-source";
export type CascaderOptionsLoader = OptionsLoader<CascaderOption>;
