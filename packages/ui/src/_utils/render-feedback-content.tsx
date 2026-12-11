import type { ReactNode } from 'react'

export function renderFeedbackContent(value: ReactNode | (() => ReactNode)) {
  if (typeof value !== 'function') return value
  const Content = value
  return <Content />
}
