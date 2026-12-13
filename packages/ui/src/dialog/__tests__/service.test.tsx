import { useEffect, useState } from "react"
import { act, fireEvent, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import Dialog from '../index'

afterEach(() => Dialog.resetDefaultOptions())

it('renders hook-based title, content and footer inside the service dialog', async () => {
  function Title() {
    const [title] = useState('Review request')
    return title
  }
  function Content() {
    const [count, setCount] = useState(0)
    return <button onClick={() => setCount(count + 1)}>Retry {count}</button>
  }
  function Footer() {
    const [note] = useState('Changes saved locally')
    return note
  }
  let handle!: ReturnType<typeof Dialog.open>
  try {
    await act(async () => { handle = Dialog.open({title: Title, content: Content, footer: Footer}) })
    const dialog = screen.getByRole('dialog', {name: 'Review request'})
    fireEvent.click(screen.getByRole('button', {name: 'Retry 0'}))
    await act(async () => handle.update({title: 'Review update'}))
    expect(screen.getByRole('dialog', {name: 'Review update'})).toBe(dialog)
    expect(screen.getByRole('button', {name: 'Retry 1'})).toBeTruthy()
    expect(screen.getByText('Changes saved locally')).toBeTruthy()
  } finally {
    await act(async () => handle?.close())
  }
  expect(await handle).toBe('close')
})
it('merges method defaults, updates the existing panel and resolves with the chosen action', async ({onTestFinished}) => {
  Dialog.setPropsDefaults({dialogClass:'order-dialog',confirmButtonText:'Component confirm'})
  onTestFinished(() => Dialog.setPropsDefaults({dialogClass:undefined,confirmButtonText:undefined}))
  const events: string[] = []
  Dialog.setDefaultOptions({confirmButtonText:'Approve',cancelButtonText:'Keep'})
  let handle!: ReturnType<typeof Dialog.confirm>
  await act(async () => { handle = Dialog.confirm({title:()=><strong>Revision</strong>,message:'First',onConfirm:()=>events.push('confirm'),
    onClose:()=>events.push('close'),onClosed:()=>events.push('closed')}) })
  const panel = screen.getByRole('dialog',{name:'Revision'})
  expect(panel.classList.contains('order-dialog')).toBe(true)
  expect(panel.classList.contains('mp-dialog--status-warning')).toBe(true)
  await act(async () => handle.update({title:'Publish',message:'Second'}))
  expect(screen.getByRole('dialog',{name:'Publish'})).toBe(panel)
  expect(screen.getByText('Second')).toBeTruthy()
  await act(async () => fireEvent.click(screen.getByRole('button',{name:'Approve'})))
  expect(await handle).toBe('confirm')
  expect(events).toEqual(['confirm','close','closed'])
  handle.update({message:'Stale'})
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('closes the latest alert independently of the underlying dialog and bypasses a pending guard', async () => {
  let first!: ReturnType<typeof Dialog.open>, second!: ReturnType<typeof Dialog.alert>
  const guard = vi.fn(()=>false)
  await act(async () => { first = Dialog.open({title:'First',cancelButtonText:'Cancel first'}) })
  await act(async () => { second = Dialog.alert({title:'Second',beforeClose:guard}) })
  fireEvent.keyDown(screen.getByRole('dialog',{name:'Second'}),{key:'Escape'})
  expect(guard).not.toHaveBeenCalled()
  await act(async () => Dialog.close())
  expect(await second).toBe('close')
  expect(screen.getByRole('dialog',{name:'First'})).toBeTruthy()
  await act(async () => fireEvent.click(screen.getByRole('button',{name:'Cancel first'})))
  expect(await first).toBe('cancel')
})

it('retires an immediate close exactly once and allows onClosed to open a replacement', async () => {
  let replacement!: ReturnType<typeof Dialog.info>, first!: ReturnType<typeof Dialog.info>
  const closed=vi.fn(()=>{replacement=Dialog.info('Replacement')})
  await act(async () => {
    first=Dialog.info({message:'Old',onClosed:closed})
    first.close()
    first.close()
  })
  expect(await first).toBe('close')
  expect(closed).toHaveBeenCalledOnce()
  expect(screen.queryByText('Old')).toBeNull()
  expect(screen.getByText('Replacement')).toBeTruthy()
  await act(async()=>replacement.update({open:false}))
  expect(await replacement).toBe('close')
})

it.each(["confirm", "cancel"] as const)("closes a guarded service dialog even if the %s listener throws", async action => {
  const cause = new Error(action)
  const report = vi.fn()
  vi.stubGlobal("reportError", report)
  const closed = vi.fn()
  const guardError = vi.fn()
  const fail = () => { throw cause }
  let handle!: ReturnType<typeof Dialog.open>
  try {
    await act(async () => {
      handle = Dialog.open({
        title: "Review changes", confirmButtonText: "Approve", cancelButtonText: "Discard",
        beforeClose: () => Promise.resolve(true), onGuardError: guardError,
        onConfirm: action === "confirm" ? fail : undefined,
        onCancel: action === "cancel" ? fail : undefined,
        onClosed: closed,
      })
    })
    const panel = screen.getByRole("dialog", { name: "Review changes" })
    await act(async () => fireEvent.click(screen.getByRole("button", { name: action === "confirm" ? "Approve" : "Discard" })))
    expect(await handle).toBe(action)
    expect(guardError).not.toHaveBeenCalled()
    expect(report).toHaveBeenCalledExactlyOnceWith(cause)
    expect(closed).toHaveBeenCalledOnce()
    expect(panel.isConnected).toBe(false)
  } finally {
    await act(async () => handle?.close())
    vi.unstubAllGlobals()
  }
})

it("settles and removes a service dialog before a notification promise rejects", async () => {
  const cause = new Error("Late close notification")
  const report = vi.fn()
  vi.stubGlobal("reportError", report)
  const closed = vi.fn()
  let reject!: (error: unknown) => void
  const notification = new Promise<void>((_, fail) => { reject = fail })
  let handle!: ReturnType<typeof Dialog.info>
  try {
    await act(async () => {
      handle = Dialog.info({ title: "Dispatch", onClose: () => notification, onClosed: closed })
    })
    const panel = screen.getByRole("dialog", { name: "Dispatch" })
    await act(async () => handle.close())
    expect(await handle).toBe("close")
    expect(closed).toHaveBeenCalledOnce()
    expect(panel.isConnected).toBe(false)
    expect(report).not.toHaveBeenCalled()
    await act(async () => reject(cause))
    expect(report).toHaveBeenCalledExactlyOnceWith(cause)
  } finally {
    await act(async () => handle?.close())
    vi.unstubAllGlobals()
  }
})

it("moves the service portal without remounting its content and cleans both containers", async () => {
  const first = document.createElement("section")
  const second = document.createElement("section")
  first.id = "dialog-service-owner"
  document.body.append(first, second)
  const before = new Set(document.body.children)
  const mounted = vi.fn()
  const closed = vi.fn(() => new Promise<void>(() => {}))
  function Draft() {
    useEffect(() => { mounted() }, [])
    const [value, setValue] = useState("Draft")
    return <input aria-label="Dispatch draft" value={value} onChange={event => setValue(event.target.value)} />
  }
  let handle!: ReturnType<typeof Dialog.open>
  try {
    Dialog.setDefaultOptions({ popupContainer: "#" + first.id })
    await act(async () => {
      handle = Dialog.open({ title: "Dispatch", content: <Draft />, onClosed: closed })
    })
    const input = first.querySelector<HTMLInputElement>("input")!
    fireEvent.change(input, { target: { value: "Edited dispatch" } })
    await act(async () => handle.update({ popupContainer: second }))
    expect(first.childElementCount).toBe(0)
    expect(second.querySelector("input")).toBe(input)
    expect(input.value).toBe("Edited dispatch")
    expect(mounted).toHaveBeenCalledOnce()
    await act(async () => handle.close())
    expect(await handle).toBe("close")
    expect(first.childElementCount).toBe(0)
    expect(second.childElementCount).toBe(0)
    expect([...document.body.children].filter(node => !before.has(node))).toEqual([])
    expect(closed).toHaveBeenCalledOnce()
  } finally {
    await act(async () => handle?.close())
    first.remove()
    second.remove()
  }
})

it("moves into another document and routes Escape through that document", async () => {
  const iframe = document.createElement("iframe")
  document.body.append(iframe)
  const owner = iframe.contentDocument!
  const target = owner.createElement("section")
  owner.body.append(target)
  const closed = vi.fn()
  let handle!: ReturnType<typeof Dialog.open>
  try {
    await act(async () => {
      handle = Dialog.open({ title: "Other document", content: <input defaultValue="Draft" />, onClosed: closed })
    })
    const panel = screen.getByRole("dialog", { name: "Other document" })
    const input = panel.querySelector<HTMLInputElement>("input")!
    fireEvent.change(input, { target: { value: "Moved draft" } })
    await act(async () => handle.update({ popupContainer: target }))
    expect(target.querySelector('[role="dialog"]')).toBe(panel)
    expect(input.ownerDocument).toBe(owner)
    expect(input.value).toBe("Moved draft")
    await act(async () => fireEvent.keyDown(document.body, { key: "Escape" }))
    expect(target.contains(panel)).toBe(true)
    await act(async () => fireEvent.keyDown(panel, { key: "Escape" }))
    expect(await handle).toBe("close")
    expect(closed).toHaveBeenCalledOnce()
    expect(target.childElementCount).toBe(0)
  } finally {
    await act(async () => handle?.close())
    iframe.remove()
  }
})

it.each([false, "[malformed-selector"] as const)("opens the service with container %s and removes its owned nodes", async popupContainer => {
  const before = new Set(document.body.children)
  let handle!: ReturnType<typeof Dialog.open>
  try {
    await act(async () => {
      handle = Dialog.open({ title: "Fallback dialog", popupContainer })
    })
    const panel = screen.getByRole("dialog", { name: "Fallback dialog" })
    const added = [...document.body.children].filter(node => !before.has(node))
    expect(added).toHaveLength(popupContainer === false ? 1 : 2)
    expect(added.some(node => node.contains(panel))).toBe(true)
    await act(async () => handle.close())
    expect([...document.body.children].filter(node => !before.has(node))).toEqual([])
  } finally {
    await act(async () => handle?.close())
  }
})
