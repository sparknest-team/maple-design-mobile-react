import { createPortal } from 'react-dom'
import { createContext, useContext, useState, type PropsWithChildren } from 'react'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { LocaleProvider } from '../../locale-provider'
import { Context } from '../../context'
import { Message } from '../index'
import { Overlay } from '../../overlay'
import { Trigger } from '../../trigger'

afterEach(async () => {
  cleanup()
  await act(async () => Message.clear())
  Message.resetDefaultOptions()
})

it('keeps hook-based service content mounted when adding a separate action', async () => {
  function Content() {
    const [count, setCount] = useState(0)
    return <button onClick={() => setCount(count + 1)}>Retry {count}</button>
  }
  function Action() {
    const [text] = useState('Queued')
    return <span>{text}</span>
  }
  await act(async () => { Message({id: 'work', duration: 0, content: Content}) })
  fireEvent.click(screen.getByRole('button', {name: 'Retry 0'}))
  await act(async () => { Message({id: 'work', duration: 0, action: Action}) })
  expect(screen.getByRole('button', {name: 'Retry 1'})).toBeTruthy()
  expect(screen.getByText('Queued')).toBeTruthy()
})

it('keeps a message opened by a close callback in another existing group', async () => {
  const firstClosed = vi.fn(() => {
    Message({id: 'replacement', position: 'bottom', duration: 0, content: 'Replacement'})
  })
  const oldClosed = vi.fn()
  await act(async () => {
    Message({id: 'first', position: 'top', duration: 0, onClosed: firstClosed})
    Message({id: 'second', position: 'bottom', duration: 0, onClosed: oldClosed})
    Message.clear()
  })
  expect(firstClosed).toHaveBeenCalledExactlyOnceWith('first')
  expect(oldClosed).toHaveBeenCalledExactlyOnceWith('second')
  expect(screen.getByText('Replacement')).toBeTruthy()
})

it.each([false, undefined] as const)('forwards native updates once to the visible alert (host: %s)', popupContainer => {
  const firstClick = vi.fn()
  const nextClick = vi.fn()
  const view = render(<Message.Component open overlay duration={0} popupContainer={popupContainer}
    id="initial-alert" aria-label="Saving" className="initial-style" style={{ opacity: 0.9 }} onClick={firstClick} />)
  const alert = screen.getByRole('alert', { name: 'Saving' })
  expect(alert.classList.contains('mp-message__wrapper')).toBe(true)
  expect(alert.id).toBe('initial-alert')
  expect(alert.style.opacity).toBe('0.9')
  fireEvent.click(alert)
  expect(firstClick).toHaveBeenCalledOnce()

  view.rerender(<Message.Component open overlay duration={0} popupContainer={popupContainer}
    id="updated-alert" aria-label="Saved" className="updated-style" style={{ opacity: 0.8 }} onClick={nextClick} />)
  expect(screen.getByRole('alert', { name: 'Saved' })).toBe(alert)
  expect(alert.classList.contains('initial-style')).toBe(false)
  expect(alert.classList.contains('updated-style')).toBe(true)
  expect(alert.style.opacity).toBe('0.8')
  expect(document.querySelectorAll('#updated-alert')).toHaveLength(1)
  fireEvent.click(alert)
  expect(firstClick).toHaveBeenCalledOnce()
  expect(nextClick).toHaveBeenCalledOnce()
})

it('reports an invalid duration in development and keeps the message open', async () => {
  vi.useFakeTimers()
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const request = vi.fn()
  try {
    const view = render(<Message.Component open content="Saving" duration={-1} resetOnUpdate
      popupContainer={false} onOpenChange={request} />)
    expect(warn).toHaveBeenCalledExactlyOnceWith('[Message] duration must be a finite nonnegative number:', -1)
    await act(async () => vi.advanceTimersByTime(10_000))
    expect(request).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toBeTruthy()

    view.rerender(<Message.Component open content="Saved" duration={100} resetOnUpdate
      popupContainer={false} onOpenChange={request} />)
    await act(async () => vi.advanceTimersByTime(100))
    expect(request).toHaveBeenCalledExactlyOnceWith(false)
    expect(warn).toHaveBeenCalledOnce()
  } finally {
    warn.mockRestore()
    vi.useRealTimers()
  }
})

it('keeps native alert attributes on the region and requests controlled closure', async () => {
  const events: string[] = []
  const props = { popupContainer: false as const, duration: 0, closable: true, closeButtonAriaLabel: 'Dismiss',
    content: 'Saved', icon: 0, action: () => <button>Undo</button>,
    onOpenChange: () => events.push('request'), onOpen: () => events.push('open'), onOpened: () => events.push('opened'),
    onClose: () => events.push('close'), onClosed: () => events.push('closed') }
  const view = render(<Message.Component {...props} open aria-live="polite" />)
  await act(async () => {})
  const region = screen.getByRole('alert')
  expect(region.getAttribute('aria-live')).toBe('polite')
  expect(region.querySelector('.mp-message__icon')?.textContent).toBe('0')
  fireEvent.click(screen.getByRole('button',{ name: 'Dismiss' }))
  expect(events).toEqual(['open','opened','request'])
  expect(screen.getByRole('alert')).toBe(region)
  view.rerender(<Message.Component {...props} open={false} />)
  await act(async () => {})
  expect(events).toEqual(['open','opened','request','close','closed'])
  expect(screen.queryByRole('alert')).toBeNull()
})

it.each([false, true])('handles an expired hover deadline (reset to persistent: %s)', (makePersistent) => {
  vi.useFakeTimers()
  try {
    const onOpenChange = vi.fn()
    const props = { open: true, popupContainer: false as const, pauseOnHover: true, resetOnUpdate: true, onOpenChange }
    const view = render(<Message.Component {...props} duration={100} />)
    const region = screen.getByRole('alert').parentElement!
    vi.setSystemTime(Date.now() + 100)
    fireEvent.mouseEnter(region)
    expect(onOpenChange).not.toHaveBeenCalled()
    if (makePersistent) view.rerender(<Message.Component {...props} duration={0} />)
    fireEvent.mouseLeave(region)
    fireEvent.mouseLeave(region)
    act(() => vi.advanceTimersByTime(1000))
    expect(onOpenChange.mock.calls).toEqual(makePersistent ? [] : [[false]])
    view.unmount()
  } finally {
    vi.useRealTimers()
  }
})

it('keeps a leaving action inactive and restores it if the message reopens', async () => {
  const undo = vi.fn(), capture = vi.fn()
  const sample = (open: boolean) => <Message.Component open={open} popupContainer={false}
    content="Draft saved" action={<button type="button" onClick={undo}>Undo</button>}
    aria-hidden={false} duration={0} onClickCapture={capture} />
  const view = render(sample(true))
  await act(async () => {})
  const alert = screen.getByRole('alert')
  const action = screen.getByRole('button', {name:'Undo'})
  fireEvent.click(action)
  expect(undo).toHaveBeenCalledOnce()
  expect(capture).toHaveBeenCalledOnce()

  view.rerender(sample(false))
  expect(alert.isConnected).toBe(true)
  expect(alert.getAttribute('aria-hidden')).toBe('true')
  expect(alert.hasAttribute('inert')).toBe(true)
  expect(screen.queryByRole('alert')).toBeNull()
  expect(screen.queryByRole('button', {name:'Undo'})).toBeNull()
  expect(fireEvent.click(action)).toBe(false)
  expect(undo).toHaveBeenCalledOnce()
  expect(capture).toHaveBeenCalledOnce()

  view.rerender(sample(true))
  expect(screen.getByRole('alert')).toBe(alert)
  expect(screen.getByRole('button', {name:'Undo'})).toBe(action)
  expect(alert.hasAttribute('inert')).toBe(false)
  expect(alert.getAttribute('aria-hidden')).toBe('false')
  fireEvent.click(action)
  expect(undo).toHaveBeenCalledTimes(2)
  expect(capture).toHaveBeenCalledTimes(2)
})

it('accepts dismissal only while the controlled message is open', async () => {
  const onOpenChange = vi.fn()
  const sample = (open: boolean) => <Message.Component open={open} closable duration={0}
    popupContainer={false} closeButtonAriaLabel="Dismiss" onOpenChange={onOpenChange} />
  const view = render(sample(true))
  await act(async () => {})
  const button = screen.getByRole('button', { name: 'Dismiss' })
  fireEvent.click(button)
  fireEvent.click(button)
  expect(onOpenChange.mock.calls).toEqual([[false], [false]])

  view.rerender(sample(false))
  expect(button.isConnected).toBe(true)
  expect(screen.queryByRole('button', { name: 'Dismiss' })).toBeNull()
  fireEvent.click(button)
  expect(onOpenChange).toHaveBeenCalledTimes(2)

  view.rerender(sample(true))
  fireEvent.click(button)
  expect(onOpenChange.mock.calls).toEqual([[false], [false], [false]])
})

it('updates by ID, scopes queues by position and isolates old handles from a reused ID', async () => {
  const closed = vi.fn()
  let first!: ReturnType<typeof Message>
  await act(async () => { first = Message.loading({ id: 0, content: 'Working' }); Message.info({ position: 'bottom', content: 'Other', duration: 0 }) })
  await act(async () => { Message.success({ id: 0, content: 'Saved', duration: 0, onClosed: closed }) })
  expect(screen.getAllByRole('alert')).toHaveLength(2)
  expect(screen.getByText('Saved').closest('[role=alert]')?.classList.contains('mp-message__wrapper-success')).toBe(true)
  await act(async () => Message.clear('top'))
  expect(closed).toHaveBeenCalledExactlyOnceWith(0)
  expect(screen.getAllByRole('alert')).toHaveLength(1)
  await act(async () => { Message({ id: 0, content: 'New', duration: 0 }); first.close() })
  expect(screen.getByText('New')).toBeTruthy()
})

it('cleans up immediate closes without mounting stale content', async () => {
  const done = vi.fn()
  await act(async () => {
    const handle = Message({ id: 'early', content: 'Old', onClosed: done })
    handle.close()
    handle.close()
    Message({ id: 'early', content: 'New', duration: 0 })
  })
  expect(done).toHaveBeenCalledExactlyOnceWith('early')
  expect(screen.queryByText('Old')).toBeNull()
  expect(screen.getAllByRole('alert')).toHaveLength(1)
})

it('tracks the configured feedback level for standalone and grouped messages', async () => {
  const start = Context.zIndex
  const variable = '--mp-internal-message-z-index'
  try {
    const view = render(<Message.Component open duration={0} content="Standalone" />)
    await act(async () => { Message.success({ content: 'Grouped', duration: 0 }); Context.zIndex = start + 50 })
    const surface = screen.getByText('Standalone').closest<HTMLElement>('.mp-message')!
    const host = screen.getByText('Grouped').closest<HTMLElement>('[data-card-feedback-host]')!
    expect(surface.style.getPropertyValue(variable)).toBe(String(start+51))
    expect(host.style.getPropertyValue(variable)).toBe(String(start+51))
    await act(async () => Message.clear())
    expect(host.isConnected).toBe(false)
    view.unmount()
    expect(surface.isConnected).toBe(false)
  } finally {
    act(() => { Context.zIndex = start })
  }
})

it('keeps loading, color and overlay independent across service updates', async () => {
  await act(async () => { Message.loading({id:'draft',status:'warning',variant:'outline',overlay:true,
    overlayClass:'draft-mask',overlayStyle:{opacity:0.4},content:'Working'}) })
  const region = screen.getByRole('alert')
  const mask = document.querySelector<HTMLElement>('.draft-mask')!
  expect(mask.getAttribute('aria-hidden')).toBe('true')
  expect(mask.style.opacity).toBe('0.4')
  const level = '--mp-internal-message-z-index'
  expect(region.closest<HTMLElement>('.mp-message')?.style.getPropertyValue(level)).toBe(mask.style.getPropertyValue(level))
  expect(region.querySelector('.mp-message-spinner')).toBeTruthy()
  expect(region.classList.contains('mp-message--variant-outline')).toBe(true)
  await act(async () => { Message.primary({id:'draft',duration:0,content:'Prepared'}) })
  expect(screen.getByRole('alert')).toBe(region)
  expect(region.classList.contains('mp-message__wrapper-primary')).toBe(true)
  expect(region.querySelector('.mp-message-spinner')).toBeNull()
  expect(mask.isConnected).toBe(false)
})

it('times ordinary loading messages and gives only the loading shortcut an indefinite default', async () => {
  vi.useFakeTimers()
  try {
    await act(async () => {
      Message({id:'short',content:'Brief progress',loading:true,overlay:true,duration:100})
      Message.loading({id:'indefinite',content:'Still working'})
      Message.loading({id:'explicit',content:'Short override',duration:150})
    })
    await act(async () => vi.advanceTimersByTime(100))
    expect(screen.queryByText('Brief progress')).toBeNull()
    expect(screen.getByText('Short override')).toBeTruthy()
    await act(async () => vi.advanceTimersByTime(5000))
    expect(screen.queryByText('Short override')).toBeNull()
    expect(screen.getByText('Still working')).toBeTruthy()
  } finally { vi.useRealTimers() }
})

it('uses the latest reset policy for same-content updates to one message', async () => {
  vi.useFakeTimers()
  const options = { id: 'timer', duration: 100, content: 'Timed message' }
  try {
    await act(async () => { Message(options) })
    await act(async () => vi.advanceTimersByTime(75))
    await act(async () => { Message({ ...options, resetOnUpdate: true }) })
    await act(async () => vi.advanceTimersByTime(50))
    expect(screen.getByText(options.content)).toBeTruthy()
    await act(async () => { Message({ ...options, resetOnUpdate: false }) })
    await act(async () => vi.advanceTimersByTime(50))
    expect(screen.queryByText(options.content)).toBeNull()
  } finally { vi.useRealTimers() }
})

it('keeps provider direction on the portaled surface and gives explicit direction precedence', () => {
  const sample = (scope: 'rtl' | 'ltr', explicit?: 'rtl' | 'ltr') =>
    <LocaleProvider dir={scope}><Message.Component open duration={0} dir={explicit} /></LocaleProvider>
  const view = render(sample('rtl'))
  const surface = screen.getByRole('alert').closest('.mp-message')
  expect(surface?.getAttribute('dir')).toBe('rtl')
  view.rerender(sample('rtl', 'ltr'))
  expect(surface?.getAttribute('dir')).toBe('ltr')
  view.rerender(sample('ltr'))
  expect(surface?.getAttribute('dir')).toBe('ltr')
  view.rerender(sample('rtl'))
  expect(surface?.getAttribute('dir')).toBe('rtl')
})

it('keeps message overlays above active popup levels in their own document', async () => {
  const frame = document.createElement('iframe')
  document.body.append(frame)
  const other = frame.contentDocument!.body
  const level = (root: HTMLElement) => root.querySelector<HTMLElement>('.feedback-backdrop')!
    .style.getPropertyValue('--mp-internal-message-z-index')
  const popup = (zIndex: number, open: boolean) => <>
    <Overlay open={open} zIndex={zIndex} lockScroll={false} />
    <Message.Component open overlay overlayClass="feedback-backdrop" duration={0} content="Main" />
  </>
  try {
    const view = render(popup(74000, true))
    await act(async () => { Message({ popupContainer: other, content: 'Frame', duration: 0,
      overlay: true, overlayClass: 'feedback-backdrop' }) })
    expect(level(document.body)).toBe('74001')
    expect(Number(level(other))).toBeLessThan(74001)
    view.rerender(popup(75000, true))
    expect(level(document.body)).toBe('75001')
    view.rerender(popup(75000, false))
    expect(Number(level(document.body))).toBeLessThan(74001)
    expect(level(document.body)).toBe(level(other))
  } finally {
    await act(async () => Message.clear())
    frame.remove()
  }
})

it('updates service message stacking when an open trigger changes its painted level', async () => {
  const popup = (zIndex: number) => <Trigger defaultOpen popupStyle={{ zIndex }} content="Delivery options">
    <button>Choose delivery</button>
  </Trigger>
  const view = render(popup(83000))
  await act(async () => { Message({ content: 'Saving', overlay: true, overlayClass: 'service-backdrop', duration: 0 }) })
  const mask = document.querySelector<HTMLElement>('.service-backdrop')!
  const level = () => Number(mask.style.getPropertyValue('--mp-internal-message-z-index'))
  expect(level()).toBe(83001)
  view.rerender(popup(84000))
  expect(level()).toBe(84001)
  fireEvent.keyDown(document, { key: 'Escape', keyCode: 229 })
  expect(screen.getByText('Delivery options')).toBeTruthy()
  expect(level()).toBe(84001)
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(screen.queryByText('Delivery options')).toBeNull()
  expect(screen.getByText('Saving')).toBeTruthy()
  expect(level()).toBeLessThan(83001)
})

it('skips an unavailable body but still uses an explicit host during document startup', async () => {
  const frame = document.createElement('iframe')
  document.body.appendChild(frame)
  const host = frame.contentDocument!.body
  const closed = vi.fn()
  const body = vi.spyOn(document, 'body', 'get').mockReturnValue(null!)
  try {
    const skipped = Message.loading({ overlay: true, onClosed: closed })
    skipped.close()
    skipped.close()
    await act(async () => {
      Message.primary({ content: 'Preparing', popupContainer: host, duration: 0 })
    })
    expect(host.querySelector('[role="alert"]')?.textContent).toBe('Preparing')
    expect(closed).not.toHaveBeenCalled()
  } finally {
    body.mockRestore()
    await act(async () => Message.clear())
    frame.remove()
  }
})

it('renders into a detached container and preserves the alert when the container is attached', async () => {
  const host = document.createElement('section')
  try {
    await act(async () => {
      Message.loading({ id: 'job', content: 'Preparing', popupContainer: host, overlay: true })
    })
    const alert = host.querySelector('[role="alert"]')
    expect(alert?.textContent).toBe('Preparing')
    document.body.appendChild(host)
    await act(async () => {
      Message.success({ id: 'job', content: 'Ready', popupContainer: host, duration: 0 })
    })
    expect(screen.getByRole('alert')).toBe(alert)
    expect(alert?.textContent).toBe('Ready')
  } finally {
    await act(async () => Message.clear())
    host.remove()
  }
})

it('keeps each service message in its own provider across same-ID updates and closure', async () => {
  const Owner = createContext('missing')
  const First = ({children}: PropsWithChildren) => <Owner.Provider value="first">{children}</Owner.Provider>
  const Second = ({children}: PropsWithChildren) => <Owner.Provider value="second">{children}</Owner.Provider>
  const Probe = () => <span>{useContext(Owner)}</span>
  const closed = vi.fn()
  const options = { duration: 0, content: <Probe /> }
  const handle = await act(async () => {
    Message.info({ ...options, id: 'other', contextWrapper: Second })
    return Message.loading({ ...options, id: 'job', contextWrapper: First, overlay: true, onClosed: closed })
  })
  const owners = () => screen.getAllByRole('alert').map(alert => alert.textContent)
  expect(owners()).toEqual(['second', 'first'])
  await act(async () => { Message({ ...options, id: 'job' }) })
  expect(owners()).toEqual(['second', 'first'])
  await act(async () => { Message({ ...options, id: 'job', contextWrapper: Second }) })
  expect(owners()).toEqual(['second', 'second'])
  await act(async () => handle.close())
  expect(owners()).toEqual(['second'])
  expect(closed).toHaveBeenCalledExactlyOnceWith('job')
})

it('forwards a user close request to the current service callbacks after a same-ID update', async () => {
  const first = vi.fn()
  const current = vi.fn()
  const closed = vi.fn()
  await act(async () => {
    Message.loading({ id: 'save', content: 'Saving', onOpenChange: first, overlay: true })
  })
  await act(async () => {
    Message.success({ id: 'save', content: 'Saved', closable: true, duration: 0,
      closeButtonAriaLabel: 'Dismiss', onOpenChange: current, onClosed: closed })
  })
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Dismiss' })) })
  expect(first).not.toHaveBeenCalled()
  expect(current.mock.calls).toEqual([[false]])
  expect(closed.mock.calls).toEqual([['save']])
  expect(screen.queryByRole('alert')).toBeNull()
})

it('notifies the latest same-tick update once when a mounted message is closed twice', async () => {
  const old = vi.fn(), current = vi.fn(), closing = vi.fn(), closed = vi.fn()
  await act(async () => {
    Message({ id: 'same-tick', content: 'Saving', closable: true, duration: 0,
      closeButtonAriaLabel: 'Dismiss', onOpenChange: old })
  })
  const button = screen.getByRole('button', { name: 'Dismiss' })
  await act(async () => {
    Message({ id: 'same-tick', content: 'Saved', closable: true, duration: 0,
      onOpenChange: current, onClose: closing, onClosed: closed })
    button.click()
    button.click()
  })
  expect(old).not.toHaveBeenCalled()
  expect(current).toHaveBeenCalledExactlyOnceWith(false)
  expect(closing).toHaveBeenCalledExactlyOnceWith('same-tick')
  expect(closed).toHaveBeenCalledExactlyOnceWith('same-tick')
  expect(screen.queryByRole('alert')).toBeNull()
})

it('tracks the source reading direction across a portal without reopening the message', async () => {
  const opened = vi.fn()
  const example = (dir?: string) => <section dir="rtl">
    <Message.Component open duration={0} overlay dir={dir} onOpen={opened} />
  </section>
  const view = render(example())
  const origin = view.container.querySelector('section')!
  const surface = screen.getByRole('alert').parentElement!
  expect(origin.contains(surface)).toBe(false)
  expect(surface.dir).toBe('rtl')
  origin.dir = 'ltr'
  await waitFor(() => expect(surface.dir).toBe('ltr'))
  view.rerender(example('rtl'))
  expect(surface.dir).toBe('rtl')
  view.rerender(example())
  expect(surface.dir).toBe('ltr')
  expect(opened).toHaveBeenCalledTimes(1)
})

it.each([false, true])('resumes a paused countdown after moving its surface (iframe: %s)', async crossDocument => {
  vi.useFakeTimers()
  const target = document.createElement('div')
  const frame = document.createElement('iframe')
  document.body.append(target, frame)
  const destination = crossDocument ? frame.contentDocument!.body : target
  const request = vi.fn()
  const tree = (popupContainer?: HTMLElement) => <Message.Component open pauseOnHover duration={100}
    popupContainer={popupContainer} onOpenChange={request} content="Export ready" />
  const view = render(tree())
  try {
    const alert = screen.getByRole('alert')
    act(() => vi.advanceTimersByTime(40))
    fireEvent.mouseEnter(alert.parentElement!)
    act(() => vi.advanceTimersByTime(120))
    expect(request).not.toHaveBeenCalled()

    view.rerender(tree(destination))
    await act(async () => {})
    expect(destination.querySelector('[role="alert"]')).toBe(alert)
    act(() => vi.advanceTimersByTime(59))
    expect(request).not.toHaveBeenCalled()
    act(() => vi.advanceTimersByTime(1))
    expect(request).toHaveBeenCalledExactlyOnceWith(false)
  } finally {
    view.unmount()
    frame.remove()
    target.remove()
    vi.useRealTimers()
  }
})

it('resumes the remaining deadline when the pointer moves from the alert to a portaled action', () => {
  vi.useFakeTimers()
  try {
    const request = vi.fn()
    render(<Message.Component open pauseOnHover duration={100} onOpenChange={request}
      content="Export ready" action={createPortal(<button>View export</button>, document.body)} />)
    const region = screen.getByRole('alert')
    const action = screen.getByRole('button', { name: 'View export' })
    act(() => vi.advanceTimersByTime(40))
    const surface = region.parentElement!
    fireEvent.mouseEnter(surface)
    act(() => vi.advanceTimersByTime(120))
    expect(request).not.toHaveBeenCalled()
    fireEvent.mouseLeave(surface, { relatedTarget: action })
    fireEvent.mouseEnter(action, { relatedTarget: surface })
    act(() => vi.advanceTimersByTime(59))
    expect(request).not.toHaveBeenCalled()
    act(() => vi.advanceTimersByTime(1))
    expect(request.mock.calls).toEqual([[false]])
  } finally {
    vi.useRealTimers()
  }
})

it.each([false, true])('reports close callback failures and releases the service host (async: %s)', async asyncCallbacks => {
  const report = vi.fn()
  vi.stubGlobal('reportError', report)
  const container = document.createElement('div')
  document.body.appendChild(container)
  const closing = new Error('onClose failed')
  const closed = new Error('onClosed failed')
  const last = new Error('last onClosed failed')
  const failing = (error: Error) => vi.fn(() => {
    if (asyncCallbacks) return Promise.reject(error)
    throw error
  })
  const onClose = failing(closing), onClosed = failing(closed)
  let first!: ReturnType<typeof Message>, second!: ReturnType<typeof Message>
  try {
    await act(async () => {
      first = Message({id: 'first', content: 'First message', duration: 0, popupContainer: container, onClose, onClosed})
      second = Message({id: 'second', content: 'Second message', duration: 0, popupContainer: container, onClosed: failing(last)})
    })
    await act(async () => first.close())
    expect(onClose).toHaveBeenCalledExactlyOnceWith('first')
    expect(onClosed).toHaveBeenCalledExactlyOnceWith('first')
    expect(report.mock.calls).toEqual([[closing], [closed]])
    expect(container.textContent).not.toContain('First message')
    expect(container.textContent).toContain('Second message')
    await act(async () => second.close())
    expect(report.mock.calls).toEqual([[closing], [closed], [last]])
    expect(container.childElementCount).toBe(0)
  } finally {
    container.remove()
    vi.unstubAllGlobals()
  }
})

it.each([false, true])('reports opening and model callback failures without losing the service queue (async: %s)', async asyncCallbacks => {
  const report = vi.fn()
  vi.stubGlobal('reportError', report)
  const container = document.createElement('div')
  document.body.appendChild(container)
  const opening = new Error('onOpen failed')
  const opened = new Error('onOpened failed')
  const changed = new Error('onOpenChange failed')
  const failing = (error: Error) => vi.fn(() => {
    if (asyncCallbacks) return Promise.reject(error)
    throw error
  })
  const onOpen = failing(opening)
  const onOpened = failing(opened)
  const onOpenChange = failing(changed)
  const onClosed = vi.fn()
  let first!: ReturnType<typeof Message>, second!: ReturnType<typeof Message>
  try {
    await act(async () => {
      first = Message({
        id: 'first', content: 'Opening can fail', duration: 0, closable: true,
        closeButtonAriaLabel: 'Dismiss first', popupContainer: container, onOpen, onOpened, onOpenChange, onClosed,
      })
      second = Message({ id: 'second', content: 'Independent message', duration: 0, popupContainer: container })
    })
    expect(onOpen).toHaveBeenCalledOnce()
    expect(onOpened).toHaveBeenCalledOnce()
    expect(report.mock.calls).toEqual([[opening], [opened]])
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Dismiss first' })))
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false)
    expect(report.mock.calls).toEqual([[opening], [opened], [changed]])
    expect(onClosed).toHaveBeenCalledExactlyOnceWith('first')
    expect(container.textContent).not.toContain('Opening can fail')
    expect(container.textContent).toContain('Independent message')
    await act(async () => second.close())
    expect(container.childElementCount).toBe(0)
  } finally {
    await act(async () => { first?.close(); second?.close() })
    container.remove()
    vi.unstubAllGlobals()
  }
})
