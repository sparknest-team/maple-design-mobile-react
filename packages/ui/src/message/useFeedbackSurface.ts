import { useLayoutEffect } from '../_utils/use-layout-effect'
import { useCallback, useContext, useState, useSyncExternalStore } from 'react'
import { CardAncestors, registerVisualSurface } from '../card/floating'
import { watchCardOwner } from '../card/owner'
import { useUIContext } from '../context'
import { highestPopupLevel, subscribePopupLevels } from '../trigger/popup-scope'

export function useFeedbackSurface(node: HTMLElement | null, positioned: boolean, register = true, onMove?: (node: HTMLElement) => void) {
  const ancestors = useContext(CardAncestors)
  const [id] = useState(() => Symbol('message'))
  const [owner, setOwner] = useState<Document | null>(null)
  const base = useUIContext().zIndex
  useLayoutEffect(() => {
    if (!node) return
    return watchCardOwner(node, doc => {
      setOwner(doc)
      return closing => {
        setOwner(null)
        if (!closing) onMove?.(node)
      }
    }, () => onMove?.(node))
  }, [node, onMove])
  const subscribe = useCallback((listener: () => void) =>
    owner ? subscribePopupLevels(owner, listener) : () => {}, [owner])
  const level = useSyncExternalStore(subscribe,
    () => owner ? Math.max(base, highestPopupLevel(owner)) + 1 : 2000, () => 2000)
  useLayoutEffect(() => {
    if (!node || !owner || !register) return
    const variable = '--mp-internal-message-z-index'
    node.style.setProperty(variable, String(level))
    const release = registerVisualSurface(owner, id, {
      node, ancestors, positioned, zIndex: level, receivesInput: () => false,
    })
    return () => {
      release()
      node.style.removeProperty(variable)
    }
  }, [node, owner, register, positioned, level, id, ancestors])
  return level
}
