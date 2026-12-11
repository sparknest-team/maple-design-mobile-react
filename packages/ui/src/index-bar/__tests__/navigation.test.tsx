import userEvent from '@testing-library/user-event'
import { Activity, createRef, useLayoutEffect } from 'react'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, onTestFinished, expect, it, vi } from 'vitest'
import { IndexBar, type IndexBarInstance } from '../index'

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.useRealTimers() })
it('scrolls only the owning container and publishes manual click before change', () => {
  const events: unknown[] = []
  const view = render(<div style={{ overflowY:'auto' }}>
    <IndexBar sticky={false} stickyOffsetTop={10} onClick={n => events.push(['click',n])} onChange={n => events.push(['change',n])}>
      <IndexBar.Anchor index={0}>Zero</IndexBar.Anchor><div><IndexBar.Anchor index="B">Bravo</IndexBar.Anchor></div>
    </IndexBar>
  </div>)
  const parent = view.container.firstElementChild as HTMLElement
  parent.scrollLeft = 12
  parent.scrollTop = 30
  parent.scrollTo = vi.fn()
  vi.spyOn(parent,'getBoundingClientRect').mockReturnValue(new DOMRect(0,20,100,80))
  vi.spyOn(screen.getByText('Bravo'),'getBoundingClientRect').mockReturnValue(new DOMRect(0,200,100,20))
  fireEvent.click(screen.getByRole('button',{name:'B'}))
  expect(parent.scrollTo).toHaveBeenCalledWith(12,200)
  expect(events).toEqual([['click','B'],['change','B']])
  expect(screen.getByRole('button',{name:'B'}).getAttribute('aria-current')).toBe('location')
})

it('keeps the active anchor on rename and follows DOM order after keyed moves', async () => {
  vi.spyOn(window,'scrollTo').mockImplementation(() => {})
  const sample = (order: number[], name: string) => <IndexBar sticky={false}>{order.map(id =>
    <IndexBar.Anchor key={id} index={id === 1 ? name : id} />)}</IndexBar>
  const view = render(sample([1,2],'A'))
  fireEvent.click(screen.getByRole('button',{name:'A'}))
  await act(async () => view.rerender(sample([2,1],'Z')))
  expect(screen.getAllByRole('button').map(b=>b.textContent)).toEqual(['2','Z'])
  expect(screen.getByRole('button',{name:'Z'}).getAttribute('aria-current')).toBe('location')
})

it('replaces queued commands, supports silent selection and cancels on unmount', async () => {
  vi.useFakeTimers()
  const ref = createRef<IndexBarInstance>()
  const change = vi.fn()
  const scroll = vi.spyOn(window,'scrollTo').mockImplementation(() => {})
  const view = render(<IndexBar sticky={false} ref={ref} onChange={change}>
    <IndexBar.Anchor index="A"/><IndexBar.Anchor index="B"/>
  </IndexBar>)
  ref.current!.scrollTo('A')
  ref.current!.scrollTo('B',{event:false})
  await act(async () => { await vi.advanceTimersByTimeAsync(64) })
  expect(scroll).toHaveBeenCalledTimes(1)
  expect(change).not.toHaveBeenCalled()
  expect(screen.getByRole('button',{name:'B'}).getAttribute('aria-current')).toBe('location')
  ref.current!.scrollTo('A')
  view.unmount()
  await vi.advanceTimersByTimeAsync(64)
  expect(scroll).toHaveBeenCalledTimes(1)
})

it('measures a non-sticky anchor independently of an enclosing Affix', () => {
  const scroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  render(<div className="mp-affix"><IndexBar sticky={false}><IndexBar.Anchor index="B">Bravo</IndexBar.Anchor></IndexBar></div>)
  vi.spyOn(screen.getByText('Bravo'), 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 70, 100, 20))
  fireEvent.click(screen.getByRole('button', { name: 'B' }))
  expect(scroll).toHaveBeenCalledWith(0, 70)
})

it('registers configured anchors and selects an explicitly named anchor with Enter', async () => {
  IndexBar.setPropsDefaults({sticky:false})
  IndexBar.Anchor.setPropsDefaults({index:0})
  onTestFinished(() => {
    IndexBar.setPropsDefaults({sticky:undefined})
    IndexBar.Anchor.setPropsDefaults({index:undefined})
  })
  vi.spyOn(window,'scrollTo').mockImplementation(() => {})
  const change = vi.fn()
  render(<IndexBar onChange={change}><IndexBar.Anchor/><IndexBar.Anchor index="B"/></IndexBar>)
  const buttons = screen.getAllByRole('button')
  expect(buttons.map(button => button.textContent)).toEqual(['0','B'])
  buttons[1].focus()
  await userEvent.keyboard('{Enter}')
  expect(change.mock.calls).toEqual([['B']])
  expect(buttons[1].getAttribute('aria-current')).toBe('location')
})

it('keeps the retained instance current after new anchors register', async () => {
  vi.useFakeTimers()
  const ref = createRef<IndexBarInstance>()
  const scroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  const change = vi.fn()
  const draw = (last: string) => <IndexBar ref={ref} sticky={false} onChange={change}>
    <IndexBar.Anchor index="A" /><IndexBar.Anchor index={last} />
  </IndexBar>
  const view = render(draw('B'))
  const retained = ref.current!
  view.rerender(draw('C'))
  expect(ref.current).toBe(retained)
  retained.scrollTo('C')
  await act(async () => { await vi.advanceTimersByTimeAsync(64) })
  expect(scroll).toHaveBeenCalledOnce()
  expect(screen.getByRole('button', {name: 'C'}).getAttribute('aria-current')).toBe('location')
  expect(change).toHaveBeenCalledExactlyOnceWith('C')

  view.unmount()
  retained.scrollTo('A')
  await act(async () => { await vi.advanceTimersByTimeAsync(64) })
  expect(scroll).toHaveBeenCalledOnce()
})

it('cancels retained commands while the index is hidden and accepts fresh commands after restoration', async () => {
  vi.useFakeTimers()
  const ref = createRef<IndexBarInstance>()
  const scroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  const draw = (mode: 'visible' | 'hidden') => <Activity mode={mode}>
    <IndexBar ref={ref} sticky={false}>
      <IndexBar.Anchor index="A" /><IndexBar.Anchor index="B" />
    </IndexBar>
  </Activity>
  const view = render(draw('visible'))
  const retained = ref.current!
  retained.scrollTo('B')
  view.rerender(draw('hidden'))
  retained.scrollTo('A')
  await act(async () => { await vi.advanceTimersByTimeAsync(64) })
  expect(scroll).not.toHaveBeenCalled()
  view.rerender(draw('visible'))
  retained.scrollTo('B')
  await act(async () => { await vi.advanceTimersByTimeAsync(64) })
  expect(scroll).toHaveBeenCalledOnce()
  expect(screen.getByRole('button', {name: 'B'}).getAttribute('aria-current')).toBe('location')
})

it.each(['selected anchor', 'new command', 'layout-effect command', 'removed anchor'])(
  'restores the cached scroll position with a %s',
  async mode => {
    vi.useFakeTimers()
    const ref = createRef<IndexBarInstance>()
    const change = vi.fn(), click = vi.fn()
    function Directory({ visibility, includeB = true, jumpOnReveal }: {
      visibility: 'visible' | 'hidden'
      includeB?: boolean
      jumpOnReveal?: boolean
    }) {
      useLayoutEffect(() => {
        if (jumpOnReveal) ref.current?.scrollTo('C')
      }, [jumpOnReveal])
      return <div style={{ overflowY: 'auto' }}>
        <Activity mode={visibility}>
          <IndexBar ref={ref} sticky={false} onChange={change} onClick={click}>
            <IndexBar.Anchor key="A" index="A">Alpha</IndexBar.Anchor>
            {includeB && <IndexBar.Anchor key="B" index="B">Bravo</IndexBar.Anchor>}
            <IndexBar.Anchor key="C" index="C">Charlie</IndexBar.Anchor>
          </IndexBar>
        </Activity>
      </div>
    }
    const view = render(<Directory visibility="visible" />)
    const container = view.container.firstElementChild as HTMLElement
    const scroll = vi.fn((leftOrOptions: number | ScrollToOptions = 0, top?: number) => {
      container.scrollTop = (typeof leftOrOptions === 'number' ? top : leftOrOptions.top) ?? 0
    })
    container.scrollTo = scroll
    vi.spyOn(container, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 80))
    vi.spyOn(screen.getByText('Bravo'), 'getBoundingClientRect')
      .mockImplementation(() => new DOMRect(0, 200 - container.scrollTop, 100, 20))
    vi.spyOn(screen.getByText('Charlie'), 'getBoundingClientRect')
      .mockImplementation(() => new DOMRect(0, 400 - container.scrollTop, 100, 20))
    const advance = () => act(async () => { await vi.advanceTimersByTimeAsync(64) })
    await advance()
    expect(scroll).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'B' }))
    await advance()
    expect(scroll.mock.calls).toEqual([[0, 200]])
    expect(change.mock.calls).toEqual([['B']])

    view.rerender(<Directory visibility="hidden" includeB={mode !== 'removed anchor'} />)
    container.scrollTop = 30
    scroll.mockClear()
    view.rerender(<Directory visibility="visible" includeB={mode !== 'removed anchor'}
      jumpOnReveal={mode === 'layout-effect command'} />)
    if (mode === 'new command') ref.current!.scrollTo('C')
    await advance()

    const target = mode === 'removed anchor' ? undefined : mode === 'selected anchor' ? 'B' : 'C'
    expect(scroll.mock.calls).toEqual(target ? [[0, target === 'C' ? 400 : 200]] : [])
    expect(change.mock.calls).toEqual(target === 'C' ? [['B'], ['C']] : [['B']])
    expect(click.mock.calls).toEqual([['B']])
    expect(screen.getAllByRole('button').find(button => button.getAttribute('aria-current') === 'location')?.textContent).toBe(target)
  }
)
