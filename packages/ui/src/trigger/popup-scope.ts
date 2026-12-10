"use client";
import { createContext } from "react";

export interface PopupScope {
  modal?: boolean;
  anchor?: Element | null;
  parent: PopupScope | null;
  level?: () => number;
  elements: () => (Element | null)[];
}
export const PopupParent = createContext<{ scope: PopupScope; open: boolean } | null>(null);

const active = new WeakMap<Document, Set<PopupScope>>();
const listeners = new WeakMap<Document, Set<() => void>>();

export function highestPopupLevel(doc: Document) {
  let highest = 0;
  for (const scope of active.get(doc) ?? []) {
    const level = scope.level?.() ?? 0;
    if (Number.isFinite(level)) highest = Math.max(highest, level);
  }
  return highest;
}

export function subscribePopupLevels(doc: Document, listener: () => void) {
  let callbacks = listeners.get(doc);
  if (!callbacks) listeners.set(doc, callbacks = new Set());
  callbacks.add(listener);
  return () => { callbacks.delete(listener); };
}

export function notifyPopupLevels(doc: Document) {
  listeners.get(doc)?.forEach(listener => listener());
}

export function registerScope(document: Document, scope: PopupScope) {
  let entries = active.get(document);
  if (!entries) active.set(document, entries = new Set());
  entries.add(scope);
  notifyPopupLevels(document);
  return () => { entries.delete(scope); notifyPopupLevels(document); };
}
function belongsTo(scope: PopupScope, ancestor: PopupScope) {
  for (let current: PopupScope | null = scope; current; current = current.parent) {
    if (current === ancestor) return true;
  }
  return false;
}
export function containsEvent(document: Document, scope: PopupScope, path: EventTarget[]) {
  return [...active.get(document) ?? []].some(entry =>
    belongsTo(entry, scope) && entry.elements().some(element => element && path.includes(element)));
}
export function containsNode(doc: Document, scope: PopupScope, node: Node) {
  for (const entry of active.get(doc) ?? []) {
    if (belongsTo(entry, scope) && entry.elements().some(element => element?.contains(node))) return true;
  }
  return false;
}
// Keep closed references visible to an open sibling whose nested panel owns the event.
const references = new WeakMap<Document, Map<PopupScope, Element>>();
export function registerReference(doc: Document, scope: PopupScope, element: Element) {
  let peers = references.get(doc);
  if (!peers) references.set(doc, peers = new Map());
  peers.set(scope, element);
  return () => { peers.delete(scope); };
}
export function isPeerSwitch(doc: Document, scope: PopupScope, event: Event) {
  const path = event.composedPath();
  const peers = references.get(doc);
  if (!peers) return false;
  const top = eventRecipient(doc, event);
  if (!top) return false;
  for (const [peer, reference] of peers) {
    if (peer !== scope && peer.parent === scope.parent && path.includes(reference) &&
        (peer === top || (top !== scope && belongsTo(top, scope)))) return true;
  }
  return false;
}
const recipients = new WeakMap<Document, WeakMap<Event, PopupScope | null>>();
function eventRecipient(doc: Document, event?: Event) {
  if (!event) return topScope([...active.get(doc) ?? []]);
  let events = recipients.get(doc);
  if (!events) recipients.set(doc, events = new WeakMap());
  if (events.has(event)) return events.get(event);
  const top = topScope([...active.get(doc) ?? []]);
  events.set(event, top);
  return top;
}
export function ownsEscape(doc: Document, scope: PopupScope, event?: Event) {
  return eventRecipient(doc, event) === scope;
}
export function hasNestedEscapeLayer(panel: Element, event: KeyboardEvent) {
  for (let scope = eventRecipient(panel.ownerDocument, event); scope; scope = scope.parent) {
    if (scope.anchor && panel.contains(scope.anchor)) return true;
  }
  return false;
}
export function ownsModalScroll(document: Document, scope: PopupScope) {
 return topScope([...active.get(document)??[]].filter(entry => entry.modal)) === scope;
}
function topScope(entries: PopupScope[]) {
 // Only leaf scopes handle dismissals. Rank sibling layers by their painted z-index.
 let top:PopupScope|null=null;
 for(const entry of entries){
  if(entries.some(other=>other!==entry&&belongsTo(other,entry)))continue;
  if(!top||(entry.level?.()??0)>=(top.level?.()??0))top=entry;
 }
 return top;
}
