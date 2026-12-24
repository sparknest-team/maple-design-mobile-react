export function normalizeDocHeading(raw) {
  return raw
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+\{#[a-z0-9-]+\}\s*$/i, "")
    .replace(/<\/?code>/gi, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

const apiBoundaryHeading = /^(?:API|Types?|类型|类型定义|Type\s+definitions?|CSS\s+Variables)$/i;

const DISALLOWED_NATIVE_TAGS = [
  "optgroup",
  "textarea",
  "progress",
  "details",
  "summary",
  "button",
  "select",
  "option",
  "dialog",
  "input",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "form",
  "img",
  "tr",
  "th",
  "td",
  "hr",
  "a",
];

const disallowedTagPattern = new RegExp(
  `(?<![A-Za-z0-9_$.])<(${DISALLOWED_NATIVE_TAGS.join("|")})(?=[\\s>/])`,
  "g",
);

function stripCommentsPreservingLines(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, match => "\n".repeat(match.split("\n").length - 1))
    .replace(/(^|[^:])\/\/.*$/gm, "$1");
}

export function parseComponentExamplesStructure(markdown, options = {}) {
  const { isFullReadme = false } = options;
  const withoutFrontmatter = markdown
    .replace(/\r\n/g, "\n")
    .replace(/^---\n[\s\S]*?\n---\n+/, "")
    .replace(/<!--[\s\S]*?-->/g, "");

  const lines = withoutFrontmatter.split("\n");
  let fence = "";
  let fenceLang = "";
  let demoFenceLines = [];
  let seenH2 = false;
  const introLines = [];
  const chapters = [];
  let currentChapter = null;
  let currentEntry = null;

  function recordDemo(src) {
    const trimmedSrc = src.trim();
    if (!trimmedSrc) return;
    if (currentEntry) {
      currentEntry.demos.push(trimmedSrc);
    } else if (currentChapter) {
      currentChapter.directDemos.push(trimmedSrc);
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();
    const fenceMatch = /^(`{3,}|~{3,})([\w-]*)/.exec(trimmed);
    if (fenceMatch) {
      if (!fence) {
        fence = fenceMatch[1];
        fenceLang = (fenceMatch[2] || "").toLowerCase();
        demoFenceLines = [];
        continue;
      } else if (trimmed.startsWith(fence) && !fenceMatch[2]) {
        if (fenceLang === "demo") {
          for (const demoLine of demoFenceLines) {
            if (demoLine.trim()) recordDemo(demoLine.trim());
          }
        }
        fence = "";
        fenceLang = "";
        demoFenceLines = [];
        continue;
      }
    }

    if (fence) {
      if (fenceLang === "demo") {
        demoFenceLines.push(line);
      }
      continue;
    }

    if (isFullReadme && !seenH2 && /^#\s+/.test(trimmed)) {
      continue;
    }
    const h2Match = /^##\s+(.+)$/.exec(line);
    if (h2Match) {
      const title = normalizeDocHeading(h2Match[1]);
      if (isFullReadme && apiBoundaryHeading.test(title)) {
        break;
      }
      seenH2 = true;
      currentEntry = null;
      currentChapter = {
        title,
        directDemos: [],
        entries: [],
      };
      chapters.push(currentChapter);
      continue;
    }

    const h3Match = /^###\s+(.+)$/.exec(line);
    if (h3Match && currentChapter) {
      currentEntry = {
        title: normalizeDocHeading(h3Match[1]),
        demos: [],
      };
      currentChapter.entries.push(currentEntry);
      continue;
    }

    const demoMatch = /^<demo\s+src="([^"]+)"[^>]*>(?:<\/demo>)?\s*$/i.exec(trimmed)
      || /^<demo\s+src="([^"]+)"\s*\/>\s*$/i.exec(trimmed);
    if (demoMatch) {
      recordDemo(demoMatch[1]);
      continue;
    }

    if (!seenH2 && trimmed) {
      introLines.push(trimmed);
    }
  }

  const filteredChapters = isFullReadme
    ? chapters.filter(
        chapter =>
          chapter.directDemos.length + chapter.entries.reduce((sum, entry) => sum + entry.demos.length, 0) > 0,
      )
    : chapters;

  return {
    hasIntro: introLines.length > 0,
    chapters: filteredChapters.map(chapter => ({
      title: chapter.title,
      directDemoCount: chapter.directDemos.length,
      directDemos: chapter.directDemos,
      entries: chapter.entries.map(entry => ({
        title: entry.title,
        demoCount: entry.demos.length,
        demos: entry.demos,
      })),
    })),
  };
}

export function toManifestShape(parsed) {
  return {
    hasIntro: parsed.hasIntro,
    chapters: parsed.chapters.map(chapter => ({
      title: chapter.title,
      directDemoCount: chapter.directDemoCount,
      entries: chapter.entries.map(entry => ({
        title: entry.title,
        demoCount: entry.demoCount,
      })),
    })),
  };
}

export function findDisallowedNativeControls(tsxSource) {
  const issues = [];
  const normalized = tsxSource.replace(/\r\n/g, "\n");
  const cleaned = stripCommentsPreservingLines(normalized);
  disallowedTagPattern.lastIndex = 0;
  let match;
  while ((match = disallowedTagPattern.exec(cleaned)) !== null) {
    const tag = match[1];
    const line = cleaned.slice(0, match.index).split("\n").length;
    issues.push(`line ${line}: disallowed native HTML <${tag}> in React demo (use component library equivalent instead)`);
  }
  return issues;
}

export function compareBilingualSymmetry(zh, en) {
  const issues = [];
  if (zh.hasIntro !== en.hasIntro) {
    issues.push(`intro mismatch between zh-CN (hasIntro=${zh.hasIntro}) and en-US (hasIntro=${en.hasIntro})`);
  }
  if (zh.chapters.length !== en.chapters.length) {
    issues.push(`chapter count mismatch between zh-CN (${zh.chapters.length}) and en-US (${en.chapters.length})`);
    return issues;
  }
  for (let i = 0; i < zh.chapters.length; i += 1) {
    const zhCh = zh.chapters[i];
    const enCh = en.chapters[i];
    if (zhCh.directDemoCount !== enCh.directDemoCount) {
      issues.push(`chapter #${i + 1} (${zhCh.title}) direct demo count mismatch: zh-CN=${zhCh.directDemoCount}, en-US=${enCh.directDemoCount}`);
    }
    if (zhCh.entries.length !== enCh.entries.length) {
      issues.push(`chapter #${i + 1} (${zhCh.title}) entry count mismatch: zh-CN=${zhCh.entries.length}, en-US=${enCh.entries.length}`);
      continue;
    }
    for (let j = 0; j < zhCh.entries.length; j += 1) {
      if (zhCh.entries[j].demoCount !== enCh.entries[j].demoCount) {
        issues.push(
          `entry #${i + 1}.${j + 1} (${zhCh.entries[j].title}) demo count mismatch: zh-CN=${zhCh.entries[j].demoCount}, en-US=${enCh.entries[j].demoCount}`,
        );
      }
    }
  }
  return issues;
}

export function compareWithUpstreamManifest(expected, actualZh, actualEn) {
  const issues = [];
  if (expected.zh.hasIntro && !actualZh.hasIntro) {
    issues.push("missing top component intro in zh-CN examples markdown");
  }
  if (expected.en?.hasIntro && !actualEn.hasIntro) {
    issues.push("missing top component intro in en-US examples markdown");
  }

  const expChapters = expected.zh.chapters;
  const actChapters = actualZh.chapters;
  if (expChapters.length !== actChapters.length) {
    issues.push(
      `H2 chapter count mismatch: upstream=[${expChapters.map(c => c.title).join(", ")}] (${expChapters.length}) vs react=[${actChapters.map(c => c.title).join(", ")}] (${actChapters.length})`,
    );
    return issues;
  }

  for (let i = 0; i < expChapters.length; i += 1) {
    const expCh = expChapters[i];
    const actCh = actChapters[i];
    if (expCh.title !== actCh.title) {
      issues.push(`H2 #${i + 1} title mismatch: upstream="${expCh.title}" vs react="${actCh.title}"`);
    }
    if (expCh.directDemoCount !== actCh.directDemoCount) {
      issues.push(`H2 "${expCh.title}" direct demo count mismatch: upstream=${expCh.directDemoCount} vs react=${actCh.directDemoCount}`);
    }
    if (expCh.entries.length !== actCh.entries.length) {
      issues.push(
        `H2 "${expCh.title}" H3 entry count mismatch: upstream=[${expCh.entries.map(e => e.title).join(", ")}] (${expCh.entries.length}) vs react=[${actCh.entries.map(e => e.title).join(", ")}] (${actCh.entries.length})`,
      );
      continue;
    }
    for (let j = 0; j < expCh.entries.length; j += 1) {
      const expEntry = expCh.entries[j];
      const actEntry = actCh.entries[j];
      if (expEntry.title !== actEntry.title) {
        issues.push(`H3 #${i + 1}.${j + 1} title mismatch: upstream="${expEntry.title}" vs react="${actEntry.title}"`);
      }
      if (expEntry.demoCount !== actEntry.demoCount) {
        issues.push(
          `H3 "${expEntry.title}" demo count mismatch: upstream=${expEntry.demoCount} vs react=${actEntry.demoCount}`,
        );
      }
    }
  }

  return issues;
}
