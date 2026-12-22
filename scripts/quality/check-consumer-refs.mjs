import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'
import { JSDOM } from 'jsdom'

const [consumer, name] = process.argv.slice(2)
const requireConsumer = createRequire(path.join(consumer, 'consumer.cjs'))
const { window } = new JSDOM('<main></main>', { pretendToBeVisual: true, url: 'http://localhost' })
for (const key of ['window', 'document', 'HTMLElement', 'Element', 'Node', 'MutationObserver', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
  Object.defineProperty(globalThis, key, { configurable: true, value: window[key] })
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true
const { Activity, act, createElement, createRef, useLayoutEffect, useState, Fragment } = requireConsumer('react')
const { createRoot } = requireConsumer('react-dom/client')
const root = createRoot(document.querySelector('main'))

try {
  const selectRef = createRef()
  const Select = requireConsumer(name + '/select').Select
  const selectProps = { ref: selectRef, options: ['Harbor'], 'aria-label': 'Recorded route' }
  await act(async () => root.render(createElement(Select, { ...selectProps, editMode: 'direct' })))
  const selectHandle = selectRef.current
  await act(async () => selectHandle.focus())
  assert.equal(document.activeElement.getAttribute('role'), 'combobox')
  await act(async () => root.render(createElement(Select, { ...selectProps, editMode: 'popup' })))
  assert.equal(selectRef.current, selectHandle)
  const selectReference = document.querySelector('[role="button"][aria-label="Recorded route"]')
  await act(async () => selectHandle.focus())
  assert.equal(document.activeElement, selectReference)
  assert.equal(document.querySelector('[role="dialog"]'), null)
  await act(async () => selectHandle.blur())
  assert.notEqual(document.activeElement, selectReference)

  const sentQueries = []
  const remoteProps = {
    ref: selectRef, editMode: 'direct', filterable: true, searchDelay: 100_000,
    options: query => { sentQueries.push(query); return ['Harbor'] },
  }
  await act(async () => root.render(createElement(Select, { ...remoteProps, open: true })))
  const remoteInput = document.querySelector('input[role="combobox"]')
  await act(async () => {
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
    setValue.call(remoteInput, 'cancelled query')
    remoteInput.dispatchEvent(new window.Event('input', { bubbles: true }))
  })
  assert.equal(remoteInput.getAttribute('aria-busy'), 'true')
  await act(async () => root.render(createElement(Select, { ...remoteProps, open: false })))
  await act(async () => selectHandle.refresh())
  assert.deepEqual(sentQueries, ['', ''])

  const { AutoComplete } = requireConsumer(name + '/auto-complete')
  const { Mention } = requireConsumer(name + '/mention')
  for (const [Field, inputValue, query, extra] of [
    [AutoComplete, 'harbor', 'harbor', { searchDelay: 100_000 }],
    [Mention, '@al', 'al', { minSearchLength: 1 }],
  ]) {
    const fieldRef = createRef()
    const requests = []
    const options = text => { requests.push(text); return ['Alice'] }
    await act(async () => root.render(createElement(Field, { ref: fieldRef, editMode: 'direct', options, ...extra })))
    const input = document.querySelector('input[role="combobox"]')
    await act(async () => {
      input.focus()
      const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
      setValue.call(input, inputValue)
      input.dispatchEvent(new window.Event('input', { bubbles: true }))
    })
    await act(async () => input.blur())
    await act(async () => fieldRef.current.refresh())
    assert.deepEqual(requests, Field === Mention ? [query, query] : ['', query])
    assert.equal(input.getAttribute('aria-expanded'), 'false')
  }

  if (Activity) {
    const { InputTag } = requireConsumer(name + '/input-tag')
    const tagJobs = []
    const tagOptions = (query, { signal }) => new Promise(resolve => { tagJobs.push({ query, signal, resolve }) })
    const renderTag = mode => root.render(createElement(Activity, { mode }, createElement(InputTag, {
      editMode: 'direct', options: tagOptions, searchDelay: 0, retainInputValue: true, autoCommitSingle: true,
    })))
    await act(async () => renderTag('visible'))
    const tagInput = document.querySelector('input[role="combobox"]')
    await act(async () => {
      tagInput.focus()
      const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
      setValue.call(tagInput, 'alice')
      tagInput.dispatchEvent(new window.Event('input', { bubbles: true }))
    })
    assert.deepEqual(tagJobs.map(job => job.query), ['alice'])
    await act(async () => renderTag('hidden'))
    assert.equal(tagJobs[0].signal.aborted, true)
    await act(async () => tagJobs[0].resolve(['Obsolete']))
    await act(async () => renderTag('visible'))
    assert.equal(tagInput.getAttribute('aria-expanded'), 'false')
    assert.equal(tagJobs.length, 1)
    await act(async () => {
      tagInput.blur()
      tagInput.focus()
    })
    assert.deepEqual(tagJobs.map(job => job.query), ['alice', 'alice'])
    await act(async () => tagJobs[1].resolve([{ value: 'alice', label: 'Alice' }]))
    assert.equal(tagJobs[1].signal.aborted, false)
    assert.match(document.querySelector('main').textContent, /Alice/)
    assert.doesNotMatch(document.querySelector('main').textContent, /Obsolete/)
  }

  const pickupQueries = []
  await act(async () => root.render(createElement(Select, {
    editMode: 'popup', defaultOpen: true, filterable: true, searchDelay: 0,
    options: query => {
      pickupQueries.push(query)
      return query === '上海' ? [{value: 'pickup', label: 'Pickup location'}] : []
    },
  })))
  const pickupField = document.querySelector('input[role="combobox"]')
  const setPickupQuery = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
  await act(async () => {
    pickupField.focus()
    pickupField.dispatchEvent(new window.CompositionEvent('compositionstart', { bubbles: true }))
    setPickupQuery.call(pickupField, '上')
    pickupField.dispatchEvent(new window.InputEvent('input', { bubbles: true, isComposing: true }))
    pickupField.dispatchEvent(new window.KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }))
    await new Promise(resolve => setTimeout(resolve, 20))
  })
  assert.deepEqual(pickupQueries, [''])
  assert.equal(pickupField.getAttribute('aria-expanded'), 'true')
  await act(async () => {
    setPickupQuery.call(pickupField, '上海')
    pickupField.dispatchEvent(new window.CompositionEvent('compositionend', { bubbles: true, data: '上海' }))
    await new Promise(resolve => setTimeout(resolve, 20))
  })
  assert.deepEqual(pickupQueries, ['', '上海'])
  assert.match(document.querySelector('[role="option"]')?.textContent ?? '', /Pickup location/)

  const InvoiceUpload = requireConsumer(name + '/upload').Upload
  const invoicesForReview = []
  const invoiceRejections = []
  await act(async () => root.render(createElement(InvoiceUpload, {
    accept: '.pdf', multiple: true, autoUpload: false, resolveType: 'file',
    beforeAdd: async files => { invoicesForReview.push(...files); throw new Error('Approval unavailable') },
    onRejected: files => invoiceRejections.push(...files),
  })))
  const invoice = new window.File(['invoice'], 'invoice.pdf', { type: 'application/pdf' })
  const note = new window.File(['note'], 'note.txt', { type: 'text/plain' })
  await act(async () => {
    const input = document.querySelector('main input[type="file"]')
    Object.defineProperty(input, 'files', { value: [note, invoice] })
    input.dispatchEvent(new window.Event('change', { bubbles: true }))
  })
  assert.deepEqual(invoicesForReview, [invoice])
  assert.deepEqual(invoiceRejections, [{ file: note, reason: 'accept' }, { file: invoice, reason: 'before-add' }])

  const { VerificationCode } = requireConsumer(name + '/verification-code')
  const codeChanges = []
  const codeFinishes = []
  const codeField = createElement(VerificationCode, {
    type: 'text', length: 3, defaultValue: 'A',
    onValueChange: value => codeChanges.push(value),
    onFinish: value => codeFinishes.push(value),
  })
  const renderCode = mode => root.render(Activity
    ? createElement(Activity, { mode }, codeField)
    : mode === 'visible' ? codeField : null)
  await act(async () => renderCode('visible'))
  const codeCells = () => Array.from(document.querySelectorAll('main input'))
  const draftCell = codeCells()[0]
  const setCodeCell = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
  await act(async () => {
    draftCell.focus()
    draftCell.dispatchEvent(new window.CompositionEvent('compositionstart', { bubbles: true }))
    setCodeCell.call(draftCell, '组')
    draftCell.dispatchEvent(new window.InputEvent('input', { bubbles: true, isComposing: true }))
  })
  await act(async () => renderCode('hidden'))
  await act(async () => renderCode('visible'))
  assert.deepEqual(codeCells().map(cell => cell.value), ['A', '', ''])
  assert.deepEqual(codeChanges, [])
  act(() => {
    const paste = new window.Event('paste', { bubbles: true, cancelable: true })
    Object.defineProperty(paste, 'clipboardData', { value: { getData: () => 'BC' } })
    codeCells()[1].dispatchEvent(paste)
  })
  await act(async () => {})
  assert.deepEqual(codeCells().map(cell => cell.value), ['A', 'B', 'C'])
  assert.deepEqual(codeChanges, ['ABC'])
  assert.deepEqual(codeFinishes, ['ABC'])

  const { Cascader } = requireConsumer(name + '/cascader')
  const hierarchyRef = createRef()
  const queryChanges = []
  await act(async () => root.render(createElement(Cascader, {
    ref: hierarchyRef, editMode: 'direct', filterable: true, defaultOpen: true,
    options: [], onInputValueChange: query => queryChanges.push(query),
  })))
  const hierarchyInput = document.querySelector('input[role="combobox"]')
  await act(async () => {
    hierarchyRef.current.focus()
    hierarchyInput.dispatchEvent(new window.CompositionEvent('compositionstart', { bubbles: true }))
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
    setValue.call(hierarchyInput, 'shang')
    hierarchyInput.dispatchEvent(new window.InputEvent('input', { bubbles: true, isComposing: true }))
  })
  assert.deepEqual(queryChanges, [])
  await act(async () => {
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
    setValue.call(hierarchyInput, '上海')
    hierarchyInput.dispatchEvent(new window.CompositionEvent('compositionend', { bubbles: true, data: '上海' }))
  })
  assert.deepEqual(queryChanges, ['上海'])

  const { PeopleSelect } = requireConsumer(name + '/people-select')
  const personJobs = []
  const loadPeople = (query, { signal }) => !query ? [] : new Promise(resolve => { personJobs.push({ query, signal, resolve }) })
  await act(async () => root.render(createElement(PeopleSelect, {
    editMode: 'direct', defaultOpen: true, filterable: true, options: loadPeople, searchDelay: 40,
  })))
  const personInput = document.querySelector('input[role="combobox"]')
  function typePerson(query) {
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
    setValue.call(personInput, query)
    personInput.dispatchEvent(new window.InputEvent('input', { bubbles: true }))
  }
  await act(async () => typePerson('ada'))
  await act(async () => { await new Promise(resolve => setTimeout(resolve, 70)) })
  assert.deepEqual(personJobs.map(job => job.query), ['ada'])
  await act(async () => typePerson('bob'))
  assert.equal(personJobs[0].signal.aborted, true)
  await act(async () => personJobs[0].resolve([{ value: 'ada', label: 'Obsolete person' }]))
  assert.doesNotMatch(document.body.textContent, /Obsolete person/)

  const { Checkbox } = requireConsumer(name + '/checkbox')
  const { Radio } = requireConsumer(name + '/radio')
  for (const [Group, value, role] of [
    [Checkbox.Group, ['new'], 'checkbox'], [Radio.Group, 'new', 'radio'],
  ]) {
    const jobs = []
    const options = (_query, { signal }) => new Promise(resolve => { jobs.push({ signal, resolve }) })
    const renderGroup = readOnly => root.render(createElement(Group, { value, options, readOnly, editMode: 'direct' }))
    await act(async () => renderGroup(false))
    assert.equal(jobs.length, 1)
    await act(async () => renderGroup(true))
    assert.equal(jobs[0].signal.aborted, true)
    await act(async () => jobs[0].resolve(['stale']))
    assert.equal(document.querySelector('input[type="' + role + '"]'), null)
    await act(async () => renderGroup(false))
    await act(async () => jobs[1].resolve(['new']))
    assert.equal(document.querySelector('input[type="' + role + '"]').checked, true)
  }

  const { Button } = requireConsumer(name + '/button')
  const buttonGroupRef = createRef()
  const renderButtonGroup = (size, disabled) => createElement(Button.Group, {ref: buttonGroupRef, size, disabled},
    createElement(Button, null, 'Save'), createElement(Button, {disabled:false}, 'Cancel'))
  await act(async () => root.render(renderButtonGroup('sm', false)))
  const groupSettings = buttonGroupRef.current.buttonGroupProvider
  assert.equal(groupSettings.size, 'sm')
  await act(async () => root.render(renderButtonGroup('lg', true)))
  assert.equal(buttonGroupRef.current.buttonGroupProvider, groupSettings)
  assert.equal(groupSettings.size, 'lg')
  assert.equal(groupSettings.disabled, true)
  assert.deepEqual(Array.from(buttonGroupRef.current.querySelectorAll('button'), button => button.disabled), [true, false])

  const { Input } = requireConsumer(name + '/input')
  const customerRef = createRef()
  const customerEditor = createRef()
  const nativeField = createRef()
  const packedFormEvents = []
  const handlePackedSubmit = event => {
    event.preventDefault()
    packedFormEvents.push(['submit', event.nativeEvent.submitter.name, new window.FormData(event.currentTarget).get('deliveryCode')])
  }
  const renderPackedForm = loading => root.render(createElement('form', { onSubmit: handlePackedSubmit },
    createElement(Input.Group, null,
      createElement(Input, { ref: nativeField, name: 'deliveryCode', defaultValue: 'A01', editMode: 'direct' }),
      createElement(Input, {
        ref: customerRef, instanceRef: customerEditor, defaultValue: 'Harbor',
        'aria-label': 'Customer', editMode: 'popup',
        onValueChange: value => packedFormEvents.push(['update', value]),
        onCommit: value => packedFormEvents.push(['commit', value]),
      })),
    createElement(Button.Group, null,
      createElement(Button, { htmlType: 'reset', name: 'reset-edit' }, 'Reset'),
      createElement(Button, { htmlType: 'submit', name: 'save-edit', loading }, 'Save'))))
  const save = () => document.querySelector('button[name="save-edit"]')
  const editInput = (element, value) => {
    const { set } = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')
    set.call(element, value)
    element.dispatchEvent(new window.InputEvent('input', { bubbles: true, composed: true, data: value }))
  }
  const sendKey = (element, key) => {
    element.dispatchEvent(new window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
  }
  await act(async () => renderPackedForm(true))
  await act(async () => save().click())
  assert.deepEqual(packedFormEvents, [])
  await act(async () => renderPackedForm(false))
  await act(async () => editInput(nativeField.current, 'B02'))
  await act(async () => save().click())
  assert.deepEqual(packedFormEvents, [['submit', 'save-edit', 'B02']])
  await act(async () => document.querySelector('button[name="reset-edit"]').click())
  assert.equal(nativeField.current.value, 'A01')

  const reference = document.querySelector('[role="button"][aria-label="Customer"]')
  await act(async () => customerEditor.current.select())
  let draft = customerRef.current
  assert.equal(document.activeElement, draft)
  assert.deepEqual([draft.selectionStart, draft.selectionEnd], [0, 'Harbor'.length])
  await act(async () => editInput(draft, 'Discard'))
  await act(async () => sendKey(draft, 'Escape'))
  assert.equal(document.activeElement, reference)
  assert.equal(customerRef.current, null)
  assert.equal(reference.textContent.trim(), 'Harbor')
  assert.deepEqual(packedFormEvents, [['submit', 'save-edit', 'B02']])
  await act(async () => reference.click())
  draft = customerRef.current
  assert.equal(draft.value, 'Harbor')
  await act(async () => editInput(draft, 'Port'))
  await act(async () => sendKey(draft, 'Enter'))
  assert.equal(customerRef.current, null)
  assert.equal(document.activeElement, reference)
  assert.equal(reference.textContent.trim(), 'Port')
  await act(async () => save().click())
  assert.deepEqual(packedFormEvents, [
    ['submit', 'save-edit', 'B02'], ['update', 'Port'], ['commit', 'Port'], ['submit', 'save-edit', 'A01'],
  ])

  const { createPortal } = requireConsumer('react-dom')
  const { Tabs, TabPane } = requireConsumer(name + '/tabs')
  const tabChanges = []
  let outsideClicks = 0
  const externalTabButton = createPortal(createElement('button', {
    id: 'external-tab-note', onClick: () => { outsideClicks++ },
  }, 'Save note'), document.body)
  await act(async () => root.render(createElement(Tabs, { onChange: value => tabChanges.push(value) },
    createElement(TabPane, { name: 'overview', title: 'Overview' }),
    createElement(TabPane, { name: 'tracking', title: createElement(Fragment, null, 'Tracking', externalTabButton) }))))
  const outsideButton = document.getElementById('external-tab-note')
  await act(async () => {
    outsideButton.focus()
    outsideButton.click()
    outsideButton.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
  })
  assert.equal(outsideClicks, 1)
  assert.equal(document.activeElement, outsideButton)
  assert.equal(document.querySelector('[role="tab"][aria-selected="true"]').textContent, 'Overview')
  assert.deepEqual(tabChanges, [])

  const shortcut = event => event.preventDefault()
  const editor = createPortal(createElement('input', { id: 'filter-query' }), document.body)
  await act(async () => root.render(createElement(Button, {
    component: 'a', href: '#filters', onKeyDownCapture: shortcut, onKeyUp: shortcut,
  }, 'Filters', editor)))
  for (const type of ['keydown', 'keyup']) {
    const key = () => new window.KeyboardEvent(type, { key: 'Enter', bubbles: true, cancelable: true })
    assert.equal(document.getElementById('filter-query').dispatchEvent(key()), true)
    assert.equal(document.querySelector('main a').dispatchEvent(key()), false)
  }

  const { Form } = requireConsumer(name + '/form')

  const renderNamedRadios = name => root.render(createElement(Form, null,
    createElement(Form.Item, { label: 'Delivery speed' },
      createElement(Radio.Group, { 'aria-label': name, defaultValue: 'standard', editMode: 'direct' },
        createElement(Radio, { value: 'standard' }, 'Standard'),
        createElement(Radio, { value: 'express' }, 'Express')))))
  const radioGroup = () => document.querySelector('[role="radiogroup"]')
  await act(async () => renderNamedRadios(undefined))
  const inheritedName = radioGroup().getAttribute('aria-labelledby')
  assert.ok(inheritedName)
  assert.equal(document.getElementById(inheritedName).textContent, 'Delivery speed')
  assert.equal(radioGroup().hasAttribute('aria-label'), false)
  assert.equal(radioGroup().querySelector('input[type="radio"][value="standard"]').checked, true)
  await act(async () => renderNamedRadios('Shipment priority'))
  assert.equal(radioGroup().hasAttribute('aria-labelledby'), false)
  assert.equal(radioGroup().getAttribute('aria-label'), 'Shipment priority')
  await act(async () => renderNamedRadios(undefined))
  assert.equal(radioGroup().hasAttribute('aria-label'), false)
  assert.equal(document.getElementById(radioGroup().getAttribute('aria-labelledby')).textContent, 'Delivery speed')
  const formRef = createRef()
  const error = { field: 'code', message: 'Required', label: 'Code', value: '', type: 'required', isRequiredError: true }
  function CustomField() {
    const { registerField, invalidateSubmitInputs } = Form.useForm().form
    useLayoutEffect(() => registerField({
      field: 'code',
      async validate() {
        invalidateSubmitInputs()
        return error
      },
      resetField() {}, clearValidate() {},
    }), [registerField, invalidateSubmitInputs])
    return null
  }
  let submits = 0
  await act(async () => root.render(createElement(Form, { ref: formRef, onSubmit: () => { submits++ } }, createElement(CustomField))))
  await act(async () => formRef.current.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true })))
  assert.equal(submits, 0)
  let callbackErrors
  const errors = await formRef.current.validateField('code', result => { callbackErrors = result })
  assert.equal(callbackErrors, errors)
  assert.deepEqual(errors.code, error)
  assert.notEqual(errors.code, error)

  const portalHost = document.body.appendChild(document.createElement('section'))
  portalHost.style.overflowY = 'auto'
  portalHost.scrollTop = 30
  const portalItem = createPortal(createElement(Form.Item, { field: 'remote' }), portalHost)
  await act(async () => root.render(createElement(Form, { ref: formRef, scrollToErrorOffsetY: '10px' }, portalItem)))
  portalHost.getBoundingClientRect = () => ({ top: 20 })
  portalHost.querySelector('[data-field]').getBoundingClientRect = () => ({ top: 125 })
  const previousMotion = window.matchMedia
  window.matchMedia = () => ({ matches: true })
  const moves = []
  portalHost.scrollTo = (left, top) => moves.push([left, top])
  formRef.current.scrollToField('remote')
  await new Promise(resolve => window.requestAnimationFrame(resolve))
  assert.deepEqual(moves, [[0, 125]])
  window.matchMedia = previousMotion
  const { Form: SelectForm } = requireConsumer(name + '/form')
  const clearedSelections = []
  function RequiredSelect() {
    const [port, setPort] = useState('Harbor')
    return createElement(SelectForm, { model: { port } },
      createElement(SelectForm.Item, { field: 'port', label: 'Port', required: true },
        createElement(Select, {
          editMode: 'popup', defaultOpen: true, value: port, options: ['Harbor', ''],
          onValueChange: setPort, onChange: value => clearedSelections.push(value),
        })))
  }
  await act(async () => root.render(createElement(RequiredSelect)))
  const clearSelection = document.querySelector('[role="dialog"] button[aria-label="清空"]')
  assert.ok(clearSelection)
  await act(async () => clearSelection.click())
  assert.equal(document.querySelector('[role="dialog"]'), null)
  assert.deepEqual(clearedSelections, [undefined])
  assert.match(document.querySelector('main').textContent, /Port不能为空/)

  await act(async () => root.render(null))
  portalHost.remove()

  const { BackTop } = requireConsumer(name + '/back-top')
  const backRef = createRef()
  const docTarget = document.scrollingElement ?? document.documentElement
  const savedTop = docTarget.scrollTop
  const savedFrame = window.requestAnimationFrame
  const savedCancel = window.cancelAnimationFrame
  let nextFrame
  const cancelled = []
  try {
    docTarget.scrollTop = 400
    window.requestAnimationFrame = callback => { nextFrame = callback; return 173 }
    window.cancelAnimationFrame = id => cancelled.push(id)
    await act(async () => root.render(createElement(BackTop, { ref: backRef })))
    await act(async () => backRef.current.scrollToTop())
    assert.equal(typeof nextFrame, 'function')
    await act(async () => root.render(createElement(BackTop, { ref: backRef, targetContainer: docTarget })))
    assert.ok(cancelled.includes(173))
    await act(async () => nextFrame(window.performance.now() + 1000))
    assert.equal(docTarget.scrollTop, 400)
  } finally {
    await act(async () => root.render(null))
    window.requestAnimationFrame = savedFrame
    window.cancelAnimationFrame = savedCancel
    docTarget.scrollTop = savedTop
  }

  const { Rate } = requireConsumer(name + '/rate')
  const rating = createRef()
  await act(async () => root.render(createElement(Rate, { ref: rating, editMode: 'popup', defaultValue: 2.5, allowHalf: true })))
  await act(async () => rating.current.focus())
  const slider = document.querySelector('[role=slider]')
  assert.ok(slider)
  assert.equal(document.activeElement, slider)
  assert.equal(slider.getAttribute('aria-valuenow'), '2.5')
  await act(async () => rating.current.blur())
  assert.notEqual(document.activeElement, slider)
  assert.ok(document.querySelector('[role=dialog]'))

  const { Slider } = requireConsumer(name + '/slider')
  const range = createRef()
  await act(async () => root.render(createElement(Slider, {
    ref: range, editMode: 'popup', range: true, defaultValue: [15, 65], ariaLabel: ['Minimum', 'Maximum'],
  })))
  await act(async () => range.current.focus(1))
  assert.equal(document.activeElement?.getAttribute('aria-label'), 'Maximum')
  await act(async () => range.current.focus(0))
  assert.equal(document.activeElement?.getAttribute('aria-label'), 'Minimum')
  await act(async () => range.current.blur())
  assert.ok(document.querySelector('[role=dialog]'))
  assert.notEqual(document.activeElement?.getAttribute('role'), 'slider')

  const { Textarea } = requireConsumer(name + '/textarea')
  const field = createRef()
  await act(async () => root.render(createElement(Textarea, { ref: field, defaultValue: 'Notes', autoSize: true })))
  assert.equal(field.current?.tagName, 'TEXTAREA')
  await act(async () => field.current.focus())
  assert.equal(document.activeElement, field.current)
  field.current.setSelectionRange(1, 4)
  assert.equal(field.current.value.slice(field.current.selectionStart, field.current.selectionEnd), 'ote')

  for (const entry of ['date', 'date-range']) {
    const DateField = requireConsumer(name + '/' + entry).default
    const dateRef = createRef()
    await act(async () => root.render(createElement(DateField, { ref: dateRef, editMode: 'popup' })))
    await act(async () => dateRef.current.focus())
    const dialog = document.querySelector('[role=dialog]')
    assert.ok(dialog?.contains(document.activeElement))
    await act(async () => dateRef.current.blur())
    assert.equal(dialog.contains(document.activeElement), false)
    assert.equal(document.querySelector('[role=dialog]'), dialog)
  }

  const DateRange = requireConsumer(name + '/date-range').default

  const dateValues = []
  await act(async () => root.render(createElement(DateRange, {
    key: 'date-icon-fixture', editMode: 'direct', defaultValue: ['2026-09-12', '2026-11-20'], emptyValue: null, clearable: true,
    openTriggerTarget: 'icon', onValueChange: value => dateValues.push(value),
    renderSuffixIcon: ({popupOpen}) => createElement('span', null, popupOpen ? 'Open state' : 'Closed state'),
    renderClearIcon: ({buttonProps}) => createElement('button', {...buttonProps, 'aria-label': 'Erase dates'}, 'Erase'),
  })))
  const calendarToggle = document.querySelector('.mp-picker-field__open-trigger')
  assert.equal(calendarToggle.textContent, 'Closed state')
  await act(async () => calendarToggle.click())
  assert.equal(calendarToggle.textContent, 'Open state')
  await act(async () => document.querySelector('[aria-label="Erase dates"]').click())
  assert.deepEqual(dateValues, [null])
  assert.equal(calendarToggle.getAttribute('aria-expanded'), 'false')

  const customRangeRef = createRef()
  await act(async () => root.render(createElement(DateRange, {
    ref: customRangeRef, editMode: 'direct', rangeGrouping: 'endpoint', openTriggerTarget: 'icon',
    value: ['2026-09-12', '2026-11-20'], 'aria-label': 'Travel dates',
    format: 'YYYY-MM-DD', valueFormat: 'YYYY-MM-DD',
    renderSelected: () => createElement('output', null, 'Travel window'),
  })))
  assert.equal(document.querySelector('input[role="combobox"]'), null)
  const customRangeTrigger = document.querySelector('button[aria-label="Travel dates"]')
  await act(async () => customRangeRef.current.focus(1))
  assert.equal(document.activeElement, customRangeTrigger)
  await act(async () => customRangeTrigger.click())
  assert.equal(document.querySelector('.mp-date-panel__endpoint-tab[aria-pressed=true]')?.dataset.rangeEndpoint, '1')
  await act(async () => customRangeRef.current.blur())
  assert.equal(customRangeTrigger.getAttribute('aria-expanded'), 'false')


  await act(async () => root.render(createElement(DateRange, {
    editMode: 'popup', rangeGrouping: 'endpoint', value: ['2026-09-12', '2026-11-20'],
    renderSeparator: () => createElement('em', null, 'until'),
  })))
  const dates = document.querySelectorAll('.mp-date-range .mp-picker-field__reference-text')
  assert.equal(dates.length, 2)
  assert.equal(dates[1].textContent, '2026-11-20')
  assert.equal(document.querySelector('.mp-picker-field__separator em')?.textContent, 'until')
  await act(async () => dates[1].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })))
  const rangeEditor = document.getElementById(dates[1].getAttribute('aria-controls'))
  assert.equal(rangeEditor?.getAttribute('role'), 'dialog')
  assert.equal(rangeEditor.querySelector('.mp-date-panel__endpoint-tab[aria-pressed=true]')?.dataset.rangeEndpoint, '1')
  await act(async () => rangeEditor.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
  assert.equal(document.activeElement, dates[1])

  const { TimeRange } = requireConsumer(name + '/time-range')
  const hoursRef = createRef()
  await act(async () => root.render(createElement(TimeRange, {
    ref: hoursRef, editMode: 'popup', rangeGrouping: 'part', format: 'HH:mm',
    value: ['09:00', '18:00'], 'aria-label': 'Delivery hours',
  })))
  await act(async () => hoursRef.current.focus(1))
  assert.match(document.activeElement.getAttribute('aria-label'), /结束时间/)
  await act(async () => hoursRef.current.focus(0))
  assert.match(document.activeElement.getAttribute('aria-label'), /开始时间/)


  const opener = document.createElement('button')
  document.body.append(opener)
  const transitionStyle = document.createElement('style')
  transitionStyle.textContent = '.mp-fade-enter-active {transition-property:opacity;transition-duration:180ms}' +
    '.mp-pop-center-enter-active {transition-property:transform;transition-duration:180ms}'
  document.head.append(transitionStyle)
  for (const entry of ['popup', 'dialog']) {
    const Layer = requireConsumer(name + '/' + entry).default
    const opened = []
    const renderLayer = open => root.render(createElement(Layer, {
      open, 'aria-label': entry, unmountOnClose: true,
      onOpened: () => opened.push(document.activeElement),
    }))
    await act(async () => renderLayer(false))
    opener.focus()
    await act(async () => renderLayer(true))
    const panel = document.querySelector('[role=dialog][aria-label="' + entry + '"]')
    assert.ok(panel)
    assert.equal(document.activeElement, panel)
    assert.equal(opened.length, 0)
    opener.focus()
    const deadline = Date.now() + 3000
    while (!opened.length && Date.now() < deadline) {
      await act(async () => new Promise(resolve => setTimeout(resolve, 20)))
    }
    assert.equal(opened.length, 1)
    assert.equal(opened[0], panel)
    await act(async () => renderLayer(false))
    assert.equal(document.activeElement, opener)
  }
  opener.remove()
  transitionStyle.remove()

  const { Message } = requireConsumer(name + '/message')
  const message = createRef()
  await act(async () => root.render(createElement(Message.Component, { ref: message, open: true, duration: 0, popupContainer: false })))
  assert.equal(field.current, null)
  assert.equal(typeof message.current?.restartTimer, 'function')
  await act(async () => root.render(createElement('section', { dir: 'rtl' },
    createElement(Message.Component, { ref: message, open: true, duration: 0, overlay: true }))))
  const messageRegion = document.querySelector('[role=alert]')
  assert.ok(messageRegion)
  assert.equal(document.querySelector('section').contains(messageRegion), false)
  assert.equal(messageRegion.closest('[dir]')?.dir, 'rtl')
  await act(async () => { document.querySelector('section').dir = 'ltr' })
  assert.equal(messageRegion.closest('[dir]')?.dir, 'ltr')



  const { Upload } = requireConsumer(name + '/upload')
  const upload = createRef()
  const item = { uid: 'receipt', name: 'Receipt.pdf', status: 'success', percent: 100 }
  await act(async () => root.render(createElement(Upload, { ref: upload, defaultValue: [item] })))
  assert.equal(upload.current.getFiles('success')[0]?.uid, item.uid)
  await act(async () => upload.current.remove(item))
  assert.equal(upload.current.getFiles().length, 0)
  assert.ok(!document.querySelector('main').textContent.includes(item.name))

  await act(async () => root.render(null))
  assert.equal(upload.current, null)
  assert.equal(message.current, null)
} finally {
  await act(async () => root.unmount())
  window.close()
}
