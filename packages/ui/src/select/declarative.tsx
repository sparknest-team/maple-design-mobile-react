import { withPropsDefaults, resolvePropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useMemo, Children, Fragment, isValidElement, useId, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { optionCatalog, groupTitle, optionDecoration } from "./options";
import type { SelectFieldNames, SelectOption, SelectOptionTagProps, SelectOptionValue } from "./options";

export interface OptionProps extends Omit<HTMLAttributes<HTMLLIElement>,"children"> {
  ref?: Ref<HTMLLIElement>;
  value?: SelectOptionValue;
  label?: string;
  disabled?: boolean;
  tagProps?: SelectOptionTagProps;
  index?: number;
  icon?: ReactNode;
  suffix?: ReactNode;
  children?: ReactNode | ((scope:{selected:boolean}) => ReactNode);
}
export interface OptgroupProps extends HTMLAttributes<HTMLLIElement> { label?: string; renderLabel?: () => ReactNode; ref?: Ref<HTMLLIElement> }
export const optionProps = {value:{type:[String,Number,Boolean,Object],default:undefined},label:String,disabled:Boolean,tagProps:Object,index:Number} as const;
export const optgroupProps = {label:String} as const;
const optionDefaults = {current: {} as Partial<OptionProps>, identityKeys: ["value"] as const};
const groupDefaults = {current: {} as Partial<OptgroupProps>};
const OptionControl = forwardRef<HTMLLIElement, OptionProps>(function Option({value, label, disabled, tagProps: _tagProps, index: _index, icon, suffix, children, ...attrs}, ref) {
  const base = "mp-select-option";
  return <li {...attrs} ref={ref} className={[base, disabled && base+"-disabled", suffix != null && base+"-has-suffix", attrs.className].filter(Boolean).join(" ")} role="option" aria-disabled={!!disabled} aria-selected={false}>
    {icon != null && <span className={base+"-icon"}>{icon}</span>}
    <span className={base+"-content"}>{typeof children === "function" ? children({selected:false}) : children ?? label ?? String(value ?? "")}</span>
    {suffix != null && <span className={base+"-suffix"}>{suffix}</span>}
  </li>;
});
const GroupControl = forwardRef<HTMLLIElement, OptgroupProps>(function Optgroup({label,renderLabel,children,...attrs}, ref) {
  const id=useId();
  return <li {...attrs} ref={ref} role="group" aria-labelledby={id} className={["mp-select-group",attrs.className].filter(Boolean).join(" ")}>
    <div id={id} className="mp-select-group-title">{renderLabel ? renderLabel() : label}</div><ul role="presentation" className="mp-select-group-options">{children}</ul>
  </li>;
});
export const Option = withPropsDefaults<OptionProps, HTMLLIElement>(OptionControl, optionProps, optionDefaults);
export const Optgroup = withPropsDefaults<OptgroupProps, HTMLLIElement>(GroupControl, optgroupProps, groupDefaults);

function textOf(children:ReactNode):string {
  return Children.toArray(children).map(node => isValidElement<{children?:ReactNode}>(node) ? textOf(node.props.children) :
    typeof node === "string" || typeof node === "number" ? String(node) : "").join("");
}
function declarativeOptions(children:ReactNode, fields:SelectFieldNames | undefined, itemConfig:Partial<OptionProps>, groupConfig:Partial<OptgroupProps>):SelectOption[] {
  const options:SelectOption[]=[];
  Children.forEach(children,node => {
    if (!isValidElement(node)) return;
    if (node.type === Fragment) options.push(...declarativeOptions((node.props as {children?:ReactNode}).children,fields,itemConfig,groupConfig));
    else if (node.type === Optgroup) {
      const group=resolvePropsDefaults(node.props as OptgroupProps, groupConfig);
      options.push({isGroup:true,[groupTitle]:group.renderLabel,label:group.label ?? "", options:declarativeOptions(group.children,fields,itemConfig,groupConfig)});
    } else if (node.type === Option) {
      const item=resolvePropsDefaults(node.props as OptionProps, itemConfig, optionDefaults.identityKeys);
      const content=item.children;
      const label=item.label ?? (typeof content === "function" ? "" : textOf(content));
      options.push({[optionDecoration]:{icon:item.icon, suffix:item.suffix, index:item.index}, [fields?.value ?? "value"]:item.value ?? label, [fields?.label ?? "label"]:label,
        [fields?.disabled ?? "disabled"]:item.disabled, [fields?.tagProps ?? "tagProps"]:item.tagProps,
        [fields?.render ?? "render"]:content == null ? undefined : (selected:boolean) => typeof content === "function" ? content({selected}) : content});
    }
  });
  return options;
}

export function useOptionCatalog(children:ReactNode, options:readonly SelectOption[] | undefined, fields?:SelectFieldNames) {
  const itemConfig = optionDefaults.current;
  const groupConfig = groupDefaults.current;
  return useMemo(() => optionCatalog([
    ...declarativeOptions(children, fields, itemConfig, groupConfig),
    ...(options ?? []),
  ], fields), [children, options, fields, itemConfig, groupConfig]);
}
