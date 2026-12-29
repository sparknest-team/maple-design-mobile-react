import type { styleGuideSection } from "./doc-routes";
import { StyleTopicOutline, StyleTopicPage, type ExtendedStyleTopic } from "./StyleTopicPage";

function resolveTopic(section?: ReturnType<typeof styleGuideSection>): ExtendedStyleTopic {
  if (!section || section === "style") return "elevation";
  return section;
}

export function StyleGuideOutline({
  english,
  section,
  activeId,
}: {
  english: boolean;
  section?: ReturnType<typeof styleGuideSection>;
  activeId?: string;
}) {
  return <StyleTopicOutline english={english} topic={resolveTopic(section)} activeId={activeId} />;
}

export default function StyleGuide({
  english,
  section,
}: {
  english: boolean;
  section?: ReturnType<typeof styleGuideSection>;
}) {
  return <StyleTopicPage english={english} topic={resolveTopic(section)} />;
}
