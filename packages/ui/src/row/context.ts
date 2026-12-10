import { createContext } from 'react'
export const RowContext = createContext({ x: 0, y: 0, div: false })
export const breakpoints = { xs: 0, sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1600 } as const
export type Breakpoint = keyof typeof breakpoints
