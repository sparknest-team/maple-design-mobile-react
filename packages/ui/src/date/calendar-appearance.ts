export interface DateRangeCalendarOptions {
  hint?: string;
  color?: string;
  titleColor?: string;
  buttonElevation?: boolean | number;
  touchable?: boolean;
}

export function calendarAppearance(options?: DateRangeCalendarOptions): DateRangeCalendarOptions {
  const { hint, color, titleColor, buttonElevation, touchable } = options ?? {};
  return {
    ...(hint !== undefined && { hint }),
    ...(color !== undefined && { color }),
    ...(titleColor !== undefined && { titleColor }),
    ...(buttonElevation !== undefined && { buttonElevation }),
    ...(touchable !== undefined && { touchable }),
  };
}
