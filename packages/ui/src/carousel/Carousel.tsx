"use client";
import { anchorDirection, observeAnchorDirection } from "../trigger/anchor-direction";
import { useLayoutEffect } from '../_utils/use-layout-effect'
import { Children, Fragment, createContext, forwardRef, isValidElement, useCallback, useContext, useImperativeHandle, useRef, useState } from 'react'
import type { CSSProperties, ComponentPropsWithRef, ReactElement, ReactNode, Ref } from 'react'
import { useI18n } from '../locale-provider/LocaleProvider'
import { withPropsDefaults } from '../_utils/with-props-defaults'
import { inertAttribute } from '../_utils/inert'
import { carouselProps, carouselItemProps } from './props'
import { carouselLayout, slideOffset, visibleSlides } from './layout'
import { useCarouselLoop } from './useCarouselLoop'
import { useCarouselNavigation, type CarouselToOptions } from './useCarouselNavigation'

import { useCarouselAutoplay, type CarouselAutoPlayConfig } from './useCarouselAutoplay'
import { observeCarouselVisibility } from './observeCarouselVisibility'

import { useCarouselGestures, isInteractive } from './useCarouselGestures'

export interface CarouselInstance {
  next(options?: CarouselToOptions): void
  prev(options?: CarouselToOptions): void
  to(slideNumber: number, options?: CarouselToOptions): void
  resize(): void
}
export interface CarouselSlotProps extends CarouselInstance {
  slideNumber: number
  length: number
  hovering: boolean
}

export type CarouselItemProps = ComponentPropsWithRef<'div'>
export type CarouselItemInstance = HTMLDivElement
type ItemState = { active: boolean; visible: boolean; label: string; style: CSSProperties }
const ItemContext = createContext<ItemState | null>(null)
const ItemControl = forwardRef<CarouselItemInstance, CarouselItemProps>(function CarouselItem({ className, style, inert, ...props }, ref) {
  const item = useContext(ItemContext)
  const element = useRef<HTMLDivElement>(null)
  const visible = item?.visible
  useImperativeHandle(ref, () => element.current!, [])
  useLayoutEffect(() => {
    const el = element.current
    const host = el?.closest<HTMLElement>(".mp-carousel")
    if (!host || !el) return
    const handoff = () => {
      const tree = el.getRootNode() as Document | ShadowRoot
      if (host.isConnected && el.contains(tree.activeElement)) host.focus({ preventScroll: true })
    }
    if (visible === false) handoff()
    else if (visible) return handoff
  }, [visible])
  return <div ref={element} role="group" aria-roledescription="slide" aria-label={item?.label} aria-hidden={item ? !item.visible : false}
    {...((inert ?? (visible === false)) && inertAttribute)} tabIndex={-1} {...props}
    className={['mp-carousel-item', item?.active && 'mp-carousel-item--active', className].filter(Boolean).join(' ')}
    style={{ ...item?.style, ...style }} />
})
export const CarouselItem = withPropsDefaults<CarouselItemProps, CarouselItemInstance>(ItemControl, carouselItemProps)

function slides(children: ReactNode): ReactElement[] {
  return Children.toArray(children).flatMap(child => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return []
    if (child.type === Fragment) return slides(child.props.children).map(node => <Fragment key={JSON.stringify([child.key,node.key])}>{node}</Fragment>)
    return child.type === CarouselItem ? [child] : []
  })
}

function NavigationSlot({ render, scope, children }: {
  render?: (scope: CarouselSlotProps) => ReactNode
  scope: CarouselSlotProps
  children: ReactNode
}) {
  return render?.(scope) ?? children
}

function cssSize(value: string | number | undefined) {
  return typeof value === 'string' && /^\d+(\.\d+)?$/.test(value) ? value + 'px' : value
}

export interface CarouselProps extends Omit<ComponentPropsWithRef<'div'>, 'onChange' | 'ref' | 'defaultValue'> {
  ref?: Ref<CarouselInstance>
  value?: number
  defaultValue?: number
  loop?: boolean
  autoPlay?: boolean | number | CarouselAutoPlayConfig
  draggable?: boolean
  touchable?: boolean
  mousewheel?: boolean
  keyboard?: boolean
  orientation?: 'horizontal' | 'vertical'
  effect?: 'slide' | 'fade' | 'card'
  height?: string | number
  slidesPerView?: number | 'auto'
  spaceBetween?: string | number
  centeredSlides?: boolean
  showArrow?: 'never' | 'always' | 'hover'
  arrowClass?: string
  indicatorClass?: string
  indicatorColor?: string
  moveSpeed?: number
  transitionTimingFunction?: string
  renderPrev?: (scope: CarouselSlotProps) => ReactNode
  renderNext?: (scope: CarouselSlotProps) => ReactNode
  renderIndicator?: (scope: CarouselSlotProps) => ReactNode
  indicator?: boolean
  indicatorType?: 'dot' | 'line' | 'slider'
  indicatorPosition?: 'bottom' | 'top' | 'left' | 'right' | 'outer'
  trigger?: 'click' | 'hover'
  previousButtonAriaLabel?: string
  nextButtonAriaLabel?: string
  onValueChange?: (value: number) => void
  onChange?: (slideNumber: number, previousSlideNumber: number, isManual: boolean) => void
}

const CarouselRoot = forwardRef<CarouselInstance, CarouselProps>(function CarouselRoot({ children, value, defaultValue, loop = true, autoPlay, draggable = false, touchable = true, mousewheel = false, keyboard, orientation, effect = 'slide',
  height, slidesPerView = 1, spaceBetween = 0, centeredSlides = false, showArrow = 'always',
  arrowClass, indicatorClass, indicatorColor, moveSpeed, transitionTimingFunction, renderPrev, renderNext, renderIndicator,
  indicator = true, indicatorType = 'dot', indicatorPosition = 'bottom', trigger, previousButtonAriaLabel,
  nextButtonAriaLabel, onValueChange, onChange, className, style, onKeyDown, onMouseEnter, onMouseLeave, onMouseOver, onMouseOut,
  onFocus, onBlur, ...attrs }, ref) {
  const items = slides(children)
  const count = items.length
  const navigation = useCarouselNavigation({ count, value, defaultValue, loop, onValueChange, onChange,
    onNavigate: () => autoplay.current?.() })
  const { current, isActive, next, prev, to } = navigation
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  useLayoutEffect(() => () => {
    setHover(false)
    setFocus(false)
  }, [])
  const [geometry, setGeometry] = useState({ viewport: 0, measured: [] as number[], gap: 0, rtl: false })
  const vertical = orientation === 'vertical'
  const dimension = vertical ? 'height' : 'width'
  const activeAxis = useRef(vertical)
  useLayoutEffect(() => { activeAxis.current = vertical }, [vertical])
  const resizeSession = useRef<{ revision: number } | null>(null)
  useLayoutEffect(() => {
    resizeSession.current = { revision: 0 }
    return () => { resizeSession.current = null }
  }, [])
  const resize = useCallback(() => {
    const session = resizeSession.current
    const vertical = activeAxis.current
    const dimension = vertical ? 'height' : 'width'
    const el = track.current
    const container = el?.parentElement
    if (!session || !el || !container) return
    const revision = ++session.revision
    const isCurrent = () => resizeSession.current === session && session.revision === revision &&
      track.current === el && el.parentElement === container
    const css = el.ownerDocument.defaultView?.getComputedStyle(el)
    if (!isCurrent()) return
    const viewport = container[vertical ? 'clientHeight' : 'clientWidth'] || container.getBoundingClientRect()[dimension]
    if (!isCurrent()) return
    const measured: number[] = []
    for (const child of Array.from(el.children)) {
      const offset = (child as HTMLElement)[vertical ? 'offsetHeight' : 'offsetWidth']
      if (!isCurrent()) return
      const size = offset || child.getBoundingClientRect()[dimension]
      if (!isCurrent()) return
      measured.push(size)
    }
    const rawGap = css?.[vertical ? 'rowGap' : 'columnGap'] ?? ''
    if (!isCurrent()) return
    let gap = 0
    if (/^[\d.]+%$/.test(rawGap)) {
      gap = viewport * parseFloat(rawGap) / 100
    } else if (rawGap && rawGap !== 'normal' && !/^[\d.]+(?:px)?$/.test(rawGap)) {
      // The computed gap can retain a percentage inside calc(), min(), or clamp().
      const probe = container.ownerDocument.createElement('div')
      Object.assign(probe.style, { position: 'absolute', visibility: 'hidden', pointerEvents: 'none',
        boxSizing: 'border-box', width: '0', height: '0', [dimension]: rawGap })
      container.appendChild(probe)
      try {
        gap = parseFloat(probe.ownerDocument.defaultView?.getComputedStyle(probe)[dimension] ?? '') || 0
      } finally {
        probe.remove()
      }
    } else {
      gap = parseFloat(rawGap) || 0
    }
    if (!isCurrent()) return
    const rtl = anchorDirection(el) === 'rtl'
    if (!isCurrent()) return
    setGeometry(last => last.viewport === viewport && last.rtl === rtl && last.gap === gap &&
      last.measured.length === measured.length && measured.every((v, i) => last.measured[i] === v)
      ? last : { viewport, measured, gap, rtl })
  }, [])
  const keyList = JSON.stringify(items.map(item => item.key))
  useLayoutEffect(() => {
    resize()
    const el = track.current
    const host = root.current
    const win = el?.ownerDocument.defaultView
    if (!host || !el?.parentElement || !win) return
    let observing = true
    const measure = () => { if (observing) resize() }
    const observer = win.ResizeObserver ? new win.ResizeObserver(measure) : undefined
    observer?.observe(el.parentElement)
    for (const child of el.children) observer?.observe(child)
    const stopObservingDirection = observeAnchorDirection(el, undefined, measure, true)
    const stopObservingVisibility = observeCarouselVisibility(host, measure)
    return () => {
      observing = false
      stopObservingDirection?.()
      observer?.disconnect()
      stopObservingVisibility()
    }
  }, [resize, vertical, keyList, spaceBetween, slidesPerView, attrs.dir, effect])
  useImperativeHandle(ref, () => ({ next, prev, to, resize }))
  const layout = carouselLayout(geometry.viewport, count, effect === 'fade' ? 1 : slidesPerView, geometry.gap, geometry.measured)
  const offset = loop ? (layout.offsets[current] ?? 0) - (centeredSlides ? (geometry.viewport - (layout.sizes[current] ?? 0)) / 2 : 0)
    : slideOffset(layout, current, geometry.viewport, centeredSlides)
  const cycle = layout.total + geometry.gap
  const sign = !vertical && geometry.rtl ? -1 : 1
  const { viewport, drag, handlers } = useCarouselGestures({ isActive, vertical, sign, count, slideSize: layout.sizes[current] || geometry.viewport,
    slidesPerView, spaceBetween, effect, centeredSlides, loop, autoPlay, draggable, touchable, mousewheel, next, prev })
  const autoplay = useCarouselAutoplay(root, autoPlay, hover, focus || drag !== null, current, count, loop,
    () => next({ isManual: false }))
  const motionGeometry = JSON.stringify([keyList, geometry.viewport, layout.sizes, geometry.gap, sign, vertical, centeredSlides, loop, effect])
  const motion = useCarouselLoop({ index: current, offset, cycle, viewport: geometry.viewport, layout, geometry: motionGeometry,
    enabled: loop && effect !== 'fade', track, moveSpeed, vertical, sign })
  const renderedOffset = motion.destination
  const windowStart = Math.min(renderedOffset - (drag ?? 0), motion.start ?? Infinity)
  const shifts = layout.offsets.map((start, i) => loop && cycle && effect !== 'fade'
    ? Math.ceil((windowStart - start - layout.sizes[i]! + 0.5) / cycle) * cycle : 0)
  const visible = effect === 'fade' ? [current] : visibleSlides({ ...layout, offsets: layout.offsets.map((n,i) => n + shifts[i]!) }, renderedOffset, geometry.viewport, current)
  const { t } = useI18n()
  const scope: CarouselSlotProps = { next, prev, to, resize, slideNumber: current + 1, length: count, hovering: hover }
  const rootStyle = {
    '--mp-internal-carousel-duration': moveSpeed !== undefined && Number.isFinite(moveSpeed) ? Math.max(0, moveSpeed) + 'ms' : undefined,
    '--mp-internal-carousel-easing': transitionTimingFunction,
    height: cssSize(height),
    ...style,
  } as CSSProperties
  return <div role="region" aria-roledescription="carousel" aria-label={t('carousel.label')} tabIndex={keyboard ? 0 : -1} {...attrs}
    ref={root} style={rootStyle} className={['mp-carousel', 'mp-carousel--'+effect, vertical && 'mp-carousel--vertical',
      geometry.rtl && 'mp-carousel--rtl', indicatorPosition === 'outer' && 'mp-carousel--outer', className].filter(Boolean).join(' ')}
    onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
    onMouseOver={e => {
      if (isActive() && e.nativeEvent.composedPath().includes(e.currentTarget)) setHover(true)
      onMouseOver?.(e)
    }}
    onMouseOut={e => {
      if (isActive() && e.nativeEvent.composedPath().includes(e.currentTarget) &&
        !(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) setHover(false)
      onMouseOut?.(e)
    }}
    onFocus={e => {
      if (isActive() && e.nativeEvent.composedPath().includes(e.currentTarget)) setFocus(true)
      onFocus?.(e)
    }}
    onBlur={e => {
      if (isActive() && e.nativeEvent.composedPath().includes(e.currentTarget) && !e.currentTarget.contains(e.relatedTarget)) setFocus(false)
      onBlur?.(e)
    }}
    onKeyDown={e => {
      onKeyDown?.(e)
      if (!isActive() || !keyboard || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey ||
        !e.nativeEvent.composedPath().includes(e.currentTarget) || isInteractive(e.target)) return
      const backwards = vertical ? 'ArrowUp' : geometry.rtl ? 'ArrowRight' : 'ArrowLeft'
      const forwards = vertical ? 'ArrowDown' : geometry.rtl ? 'ArrowLeft' : 'ArrowRight'
      if (![backwards, forwards, 'Home', 'End'].includes(e.key)) return
      e.preventDefault()
      if (e.key === 'Home') to(1)
      else if (e.key === 'End') to(count)
      else if (e.key === backwards) prev()
      else next()
    }}>
    <div ref={viewport} className="mp-carousel__viewport" style={{ touchAction: touchable ? vertical ? "pan-x" : "pan-y" : "auto" }} {...handlers}><div ref={track} className="mp-carousel__track" style={{ gap: cssSize(spaceBetween), transitionDuration: drag !== null || motion.snap ? "0ms" : undefined,
      transform: effect === 'fade' ? undefined : 'translate'+(vertical ? 'Y' : 'X')+'('+((-renderedOffset + (drag ?? 0)) * sign)+'px)' }}>
      {items.map((item,i) => <ItemContext.Provider key={item.key} value={{ active: i === current, visible: visible.includes(i),
        label: t('carousel.slide').replace('{index}',String(i+1)).replace('{total}',String(count)),
        style: effect === 'fade' ? {} : { flexShrink: 0, [dimension]: slidesPerView === 'auto' ? 'auto' : geometry.viewport ? layout.sizes[i] : 100/(slidesPerView || 1)+'%',
          translate: shifts[i] ? vertical ? '0 '+shifts[i]+'px' : shifts[i]! * sign+'px 0' : undefined } }}>{item}</ItemContext.Provider>)}
    </div></div>
    {(showArrow === 'always' || (showArrow === 'hover' && (hover || focus))) && (['prev','next'] as const).map(dir => {
      const previous = dir === 'prev'
      const rotation = vertical ? (previous ? -90 : 90) : previous !== geometry.rtl ? 180 : 0
      const custom = previous ? renderPrev : renderNext
      return <NavigationSlot key={dir} render={custom} scope={scope}>
        <button type="button" className={['mp-carousel__arrow', 'mp-carousel__arrow-'+dir, arrowClass].filter(Boolean).join(' ')}
          aria-label={previous ? previousButtonAriaLabel ?? t('carousel.previous') : nextButtonAriaLabel ?? t('carousel.next')}
          disabled={!count || (!loop && current === (previous ? 0 : count-1))}
          onClick={() => navigation[dir]()}>
          <svg aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" style={{ transform: `rotate(${rotation}deg)` }}>
            <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" />
          </svg>
        </button>
      </NavigationSlot>
    })}
    <NavigationSlot render={renderIndicator} scope={scope}>{indicator && count > 1 && <div className={['mp-carousel__indicators', 'mp-carousel--indicators-'+indicatorPosition, indicatorClass].filter(Boolean).join(' ')}>
      {items.map((item,i) => <button key={item.key} type="button" aria-current={current === i || undefined}
        style={{ background: indicatorColor }} aria-label={t('carousel.goto').replace('{index}',String(i+1))} onClick={() => to(i+1)}
        onPointerEnter={e => { if (trigger === 'hover' && e.pointerType === 'mouse') to(i+1) }}
        className={'mp-carousel__indicator mp-carousel--indicator-'+indicatorType+(current === i ? ' mp-carousel--indicator-active' : '')} />)}
    </div>}</NavigationSlot>
  </div>
})
export const Carousel = Object.assign(withPropsDefaults<CarouselProps, CarouselInstance>(CarouselRoot, carouselProps), { Item: CarouselItem })
