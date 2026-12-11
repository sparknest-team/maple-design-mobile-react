import { Component, type RefObject } from "react";
import { remapMentionOffset, type MentionSpan } from "./token-edit";
import { isMentionFieldFocused } from "./field-focus";

type Field = HTMLInputElement | HTMLTextAreaElement;
interface Props {
  field: RefObject<Field | null>;
  model: string;
  spans: MentionSpan[];
  composing: boolean;
}
interface Selection {
  field: Field;
  start: number;
  end: number;
  direction: Field["selectionDirection"];
}

// Updating a controlled field can move the native selection to the end.
// Capture it before React writes the newly resolved labels into the DOM.
export class AtomicSelection extends Component<Props, Record<string, never>, Selection | null> {
  getSnapshotBeforeUpdate(previous: Props): Selection | null {
    const { field: { current: field }, model, spans, composing } = this.props;
    if (!isMentionFieldFocused(field) || composing || previous.composing ||
        model !== previous.model || previous.spans === spans) return null;
    if (previous.spans.every((span, index) => span.text === spans[index]?.text)) return null;
    return {
      field,
      start: remapMentionOffset(previous.spans, spans, field.selectionStart ?? 0),
      end: remapMentionOffset(previous.spans, spans, field.selectionEnd ?? 0),
      direction: field.selectionDirection,
    };
  }

  componentDidUpdate(_previous: Props, _state: Record<string, never>, selection: Selection | null) {
    if (selection && selection.field === this.props.field.current &&
        isMentionFieldFocused(selection.field)) {
      selection.field.setSelectionRange(selection.start, selection.end, selection.direction ?? undefined);
    }
  }

  render() { return null; }
}
